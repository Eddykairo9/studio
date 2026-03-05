# **App Name**: InvtPro

## Core Features:

- User Authentication & Authorization: Secure login, session management, and role-based access control for Admin and Staff users, integrated with the PostgreSQL backend.
- Product Catalog Management: Admins can create, edit, view, and delete products, including details like ID, name, barcode, category, supplier, and price, with persistent storage in PostgreSQL.
- Real-time Stock Tracking: View current stock levels for all products, process inventory adjustments (e.g., restocks), and update quantities in the PostgreSQL database.
- Supplier Directory: Manage a comprehensive list of suppliers, including their contact information, and associate them with specific products; all data stored in PostgreSQL.
- Basic Reporting & Low Stock Alerts: Generate essential reports (e.g., low stock items, total product count) and provide automated alerts for products reaching predefined reorder levels, fetched from PostgreSQL.
- Admin User Management: Admins can manage system users, including approving new accounts, deactivating existing users, and assigning or modifying user roles.
- Intelligent Reorder Recommendation Tool: An AI-powered tool that analyzes historical sales data, seasonal trends, and supplier lead times to suggest optimal reorder quantities and timing for inventory restocking.

## Style Guidelines:

- The visual design will adopt a light color scheme to ensure optimal readability and a clean, professional aesthetic for prolonged use in an enterprise environment.
- Primary interactive color: A professional and trustworthy medium blue (#6689CC). This will be used for buttons, links, and key active elements.
- Background color: A very light, almost white blue-grey (#F0F1F5), subtly derived from the primary hue to provide a harmonious and unobtrusive backdrop for content.
- Accent color: A deep, rich purple-blue (#4B33CC) used for highlights, charts, and secondary call-to-action elements, offering a strong contrast against the primary palette.
- Headline and body font: 'Inter', a modern, objective sans-serif, ensuring excellent readability and a contemporary feel for all content, from dashboard statistics to detailed reports.
- Use a set of clear, line-based, and functionally descriptive icons to aid navigation and data comprehension across various management modules.
- The layout will follow a standard enterprise dashboard pattern, featuring a persistent header for branding and global actions, a sidebar for primary navigation, and a main content area for module-specific views. The design will be optimized for desktop screen sizes as the primary use case.
- Incorporate subtle and quick animations for state changes (e.g., form submissions, data loading, navigation transitions) to provide smooth user feedback without distraction.