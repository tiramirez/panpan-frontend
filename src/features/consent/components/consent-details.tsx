export function ConsentDetails() {
    return (
        <>
            <p><strong>What we store</strong><br />A random ID (like <code>f47ac10b-…</code>) saved in your browser's local storage.</p>
            <p className="mt-3"><strong>Why</strong><br />We test different product orders to learn what's most useful for the group. Your device is assigned to one version so you see a consistent list each visit.</p>
            <p className="mt-3"><strong>How it relates to your order</strong><br />If you place an order, that random ID is stored alongside it. We can technically link the ID to your name within our own systems, but experiment results are always analyzed as group totals — never by individual.</p>
            <p className="mt-3"><strong>What we never do</strong></p>
            <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Share your data with any third party</li>
                <li>Use the link to profile or target you individually</li>
                <li>Build a record of your browsing or buying habits</li>
            </ul>
            <p className="mt-3"><strong>Opting out</strong><br />Click Decline, or clear your browser's local storage at any time. If no consent is found we serve the default product list and record nothing.</p>
        </>
    );
}
