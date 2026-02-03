const { spawn } = require('child_process');
const fs = require('fs/promises');
const path = require('path');
const { parseArgs } = require('node:util');

const zoneNames = {
  green: 'green',
  yellow: 'yellow',
  red: 'red',
};
const statusType = {
  deprecated: 'deprecated',
  stable: 'stable',
};

const { values } = parseArgs({
  options: {
    packageName: { type: 'string' },
  },
  strict: true,
});

const SLAtime = 15;

const packageName = values.packageName;
const feedPath = path.resolve(__dirname, `./${packageName}/version-feed.json`);

const args = [
  'artifacts',
  'versions',
  'list',
  '--repository=npm-standard',
  '--location=europe',
  '--format=json',
  '--limit=1',
  `--package=@epo%2F${packageName}-v4`,
  '--project=p-epo-gar-prj-9a26',
  '--sort-by=~createTime',
];

const createSLA = (timestamp) => {
  const date = new Date(timestamp);

  // Add months (SLA period)
  date.setMonth(date.getMonth() + SLAtime);

  // set the last day of the month for SLA
  date.setMonth(date.getMonth() + 1);
  date.setDate(0);

  return date.toISOString().slice(0, 10);
};

const createNewVersion = (data) => {
  const { name, createTime } = data;
  const version = name.split('/').pop();
  const formattedTime = new Date(createTime).toISOString().slice(0, 10);

  return {
    version,
    status: 'stable',
    zone: zoneNames.green,
    publishedAt: formattedTime,
    slaEnd: createSLA(createTime),
    tags: ['latest'],
    deprecated: false,
  };
};

const getLatestArtifactVersion = () => {
  return new Promise((resolve, reject) => {
    console.log(`🚀 Running: gcloud`);

    let output = '';
    const child = spawn('gcloud', args, {
      shell: true,
      stdio: ['ignore', 'pipe', 'pipe'], // separate stdout/stderr
    });
    let stderr = '';

    child.stdout.on('data', (data) => {
      output += data.toString();
    });

    child.stderr.on('data', (data) => {
      const msg = data.toString();
      stderr += msg;
      process.stderr.write(`[stederr message]: ${msg}`);
    });

    child.on('close', (code) => {
      if (code !== 0) {
        console.error(`❌ gcloud exited with code ${code}`);
        console.error('------ STDERR ------');
        console.error(stderr || '(no stderr output)');

        reject(new Error(`gcloud exited with code ${code}`));
        return reject(new Error(`gcloud exited with code ${code}`));
      } else {
        console.log('✅ gcloud finished successfully');
      }
      try {
        const versions = JSON.parse(output);
        if (Array.isArray(versions) && versions.length > 0) {
          const newVersion = createNewVersion(versions[0]);
          resolve(newVersion);
        }
      } catch (err) {
        reject(new Error(`Failed to parse gcloud output: ${err.message}`));
      }
    });
  });
};

const isDeprecated = (zone) => zone === zoneNames.red || zone === zoneNames.yellow;

const clearLatestTag = (tags) => {
  const index = tags.indexOf('latest');
  if (index !== -1) {
    tags.splice(index, 1);
  }
  return tags;
};

const updateVersionWithZoneData = (zones, versions) => {
  const versionToZoneMap = new Map();

  for (const zone in zones) {
    const zoneVersions = zones[zone] && zones[zone].versions;
    if (Array.isArray(zoneVersions)) {
      for (const version of zoneVersions) {
        versionToZoneMap.set(version, zone);
      }
    }
  }

  return versions.map((item, i) => {
    const zone = versionToZoneMap.get(item.version);
    const tags = item.tags;
    const deprecated = isDeprecated(zone);

    return {
      ...item,
      zone,
      status: deprecated ? statusType.deprecated : statusType.stable,
      deprecated,
      tags: i !== 0 ? clearLatestTag(tags) : tags,
    };
  });
};

const updateVersions = (versionFeed, newElement, removedElement) => {
  const { zones, versions } = versionFeed;
  versions.unshift(newElement);
  const fileterdVersions = versions.filter((item) => item.version !== removedElement);

  return updateVersionWithZoneData(zones, fileterdVersions);
};

const updateZonesInPlace = (zones, newGreenVersion) => {
  const { green, yellow, red } = zones;
  let removedElement = null;
  const greenLength = green.versions.length;
  // Add new item to front of green zone
  green.versions.unshift(newGreenVersion);

  //shift to yellow or red zone only if green zone list is full
  if (greenLength >= 12) {
    // Shift green's last to front of yellow zone
    if (green.versions.length > 1) {
      yellow.versions.unshift(green.versions.pop());
    }

    // Shift yellow's last to front of red zone
    if (yellow.versions.length > 1) {
      red.versions.unshift(yellow.versions.pop());
    }

    // Remove last item from red zone
    if (red.versions.length > 0) {
      removedElement = red.versions.pop();
    }
  }

  return { zones, removedElement };
};

const appendToJsonFile = async (filePath, newData) => {
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    const versionsFeed = JSON.parse(fileContent);
    const alreadyExists = versionsFeed.versions.some((entry) => entry.version === newData.version);
    const { zones, removedElement } = updateZonesInPlace(versionsFeed.zones, newData.version);

    if (alreadyExists) {
      console.log(`Version ${newData.version} already exists. No update made.`);
      return;
    }

    return {
      ...versionsFeed,
      lastUpdated: new Date(),
      zones,
      versions: updateVersions(versionsFeed, newData, removedElement),
    };
  } catch (error) {
    console.error('Error handling JSON file:', error);
  }
};

const updateVersionsFeed = async (path, newVersion) => {
  const { versions } = newVersion;
  await fs.writeFile(path, JSON.stringify(newVersion, null, 2));
  console.log(`Version ${versions[0].version} added successfully.`);
};

const generateFeed = async (filePath) => {
  const versionDetails = await getLatestArtifactVersion();
  const versionData = await appendToJsonFile(filePath, versionDetails);
  if (versionData) await updateVersionsFeed(filePath, versionData);
};

generateFeed(feedPath);
