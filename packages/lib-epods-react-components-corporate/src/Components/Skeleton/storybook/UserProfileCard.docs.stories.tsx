import React, { useEffect, useState } from 'react';
import { Skeleton } from '../index';
import { Card } from '../../Card';
import { Avatar } from '../../Avatar';

export default {
  title: 'Information/Skeleton/UserProfileCard',
  component: Skeleton,
};

export const UserProfileCard = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ name: string; bio: string } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setUser({ name: 'Username', bio: 'Description' });
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ padding: 32, maxWidth: 600, margin: 'auto' }}>
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
          {loading ? (
            <Skeleton height="64px" width="64px" borderRadius="50%" animation />
          ) : (
            <Avatar name={user?.name} size="large" />
          )}
          <div style={{ marginLeft: '24px', width: '80%' }}>
            {loading ? (
              <>
                <Skeleton height="20px" width="30%" animation /> <br />
                <Skeleton height="16px" width="40%" animation />
              </>
            ) : (
              <>
                <h2 style={{ margin: 0, marginBottom: 8 }}>{user?.name}</h2>
                <div style={{ color: '#666' }}>{user?.bio}</div>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};
