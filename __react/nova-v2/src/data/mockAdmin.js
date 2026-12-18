// Static mock data for UI demonstration only. Replace with localStorage data.
export const orderStatuses = ["Pending", "Processing", "Shipped", "Completed", "Cancelled"];

export const mockOrders = [
    { id: 1731400001, customer: "Amelia Carter", createdAt: "2026-12-10T09:24:00Z", total: 378.0, status: "Pending" },
    { id: 1731400002, customer: "Daniel Okafor", createdAt: "2026-12-09T15:02:00Z", total: 129.0, status: "Processing" },
    { id: 1731400003, customer: "Sofia Martinez", createdAt: "2026-12-07T11:40:00Z", total: 212.5, status: "Shipped" },
    { id: 1731400004, customer: "Liam Nguyen", createdAt: "2026-12-03T18:15:00Z", total: 89.0, status: "Completed" },
    { id: 1731400005, customer: "Hannah Weber", createdAt: "2026-11-29T08:51:00Z", total: 64.0, status: "Cancelled" },
];

export const mockUsers = [
    { id: 1, name: "Amelia Carter", email: "amelia.carter@example.com", createdAt: "2026-11-02T10:12:00Z" },
    { id: 2, name: "Daniel Okafor", email: "daniel.okafor@example.com", createdAt: "2026-11-08T14:33:00Z" },
    { id: 3, name: "Sofia Martinez", email: "sofia.martinez@example.com", createdAt: "2026-11-15T09:05:00Z" },
    { id: 4, name: "Liam Nguyen", email: "liam.nguyen@example.com", createdAt: "2026-11-21T17:48:00Z" },
    { id: 5, name: "Hannah Weber", email: "hannah.weber@example.com", createdAt: "2026-12-01T12:20:00Z" },
];

export const mockCustomerOrders = [
    {
        id: 1731400001,
        createdAt: "2026-12-10T09:24:00Z",
        total: 378.0,
        status: "Processing",
        items: [
            { name: "Aero Wireless Headphones", quantity: 1, price: 129 },
            { name: "Pulse Smartwatch S5", quantity: 1, price: 249 },
        ],
    },
    {
        id: 1731400004,
        createdAt: "2026-12-03T18:15:00Z",
        total: 89.0,
        status: "Completed",
        items: [{ name: "Stride Runner Sneakers", quantity: 1, price: 89 }],
    },
];
