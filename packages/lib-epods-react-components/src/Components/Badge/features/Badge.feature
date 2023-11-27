@integration-test

Feature: Scenarios related to the DS Badge component

    # Link to Wireframe in Figma: https://www.figma.com/file/WOcVow0UPaEqgySwDNOPmw/DS-UI-Kit-v2.0-Assets?node-id=3999%3A325633
    # Link to Business Requirements: https://batavia.internal.epo.org/designsystemmaster/assets/information/tagbadge

    Background: User is Logged In
        Given DS UI Kit v 2.0 is open
        And User has access rights
    # Background to be used for all scenarios in this feature file, unless the role is specifically indicated within the individual scenario.

    Scenario Outline: Badge - background & text colour

        When User selects Badge in variant <BadgeVariant>
        Then Badge is displayed in Background Colour <BadgeBackgroundColour>
        And Badge displays text "1" with
            | Text Colour       | Text Alignment |
            | <BadgeTextColour> | Center         |

        # Applicable Badge Variants: Default, Disabled

        Examples:
            | BadgeVariant | BadgeBackgroundColour | BadgeTextColour | Comment  |
            | Default      | Light Green/700       | White           | Positive |
            | Default      | Blue grey/50          | Primary Blue    | Neutral  |
            | Disabled     | Red/100               | White           | Error    |


    Scenario Outline: Badge - Viewport
        # The viewport of the Badge component will be adapted to the type of the screen used by the User
        Given User uses Device <DeviceSize>
        When User selects Badge with
            | Variant | Background Colour | Badge Text | Badge Text Colour | Badge Text Alignment |
            | Default | Light Green/700   | 1          | White             | Center               |
        Then Badge is displayed with
            | Size        | Variant | Background Colour | Text | Text Colour | Text Alignment |
            | <BadgeSize> | Default | Light Green/700   | 1    | White       | Center         |

        # for each DeviceSize: to define the range of sizes in inches

        Examples:
            | DeviceSize               | BadgeSize |
            | Computer Desktop Monitor | XXL       |
            | Laptop                   | XL2       |
            | Tablet                   | LG        |