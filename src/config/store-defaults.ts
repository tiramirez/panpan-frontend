import { StoreConfig } from '@/types/catalog';

// Fallback while GET /config loads (or if it fails). The source of truth is
// panpan-backend lambdas/shared/store_config.py + store_config.json in S3.
export const STORE_DEFAULTS: StoreConfig = {
    serviceFee: 4.0,
    storeOpenDays: 3,
    schedule: {
        tagline: 'A neighborhood buying club',
        orderDeadline: 'Order by Wednesday at 10AM',
        closedMessage: 'We open on Monday at 17:00 and close on Thursdays at 18:00',
    },
    pickup: {
        location: 'Third Wheel Cheese',
        address: '705 S 50th Street, Philadelphia, PA',
        windows: ['Friday 3PM–7PM', 'Saturday 10AM–2PM'],
    },
    contactEmail: 'pandemicpantrywest@gmail.com',
    store: null,
    campaigns: [
        {
            id: 'tip',
            enabled: true, // End of year tip jar; set to false to hide it
            title: 'End of Year Tip Jar for PanPan Staff',
            description: "All tips are divided amongst PanPan staff. We don't normally accept tips for the rest of the year. If you've enjoyed the service and work of our staff this year, consider leaving them a tip!",
            options: [
                { label: 'No Tip', value: 0 },
                { label: '$1', value: 1 },
                { label: '$2', value: 2 },
                { label: '$5', value: 5 },
            ],
            max: 1000,
        },
        {
            id: 'donation',
            enabled: true,
            title: 'Philly People of Hope Donation',
            description: 'Philly People of Hope is a local, community-led effort to provide fresh groceries, hot meals, and other resources to neighbors experiencing homelessness or food insecurity. The produce, eggs, bread, and other products PanPan donates every week are picked up on Saturday afternoons and given away either as raw ingredients or as nutritious meals prepared by a team of volunteer cooks. Your donations allow PanPan to purchase high quality food from our local suppliers to be donated to community members in need.',
            options: [
                { label: 'No donation', value: 0 },
                { label: '$1', value: 1 },
                { label: '$2', value: 2 },
                { label: '$5', value: 5 },
            ],
            max: 500,
        },
    ],
};
