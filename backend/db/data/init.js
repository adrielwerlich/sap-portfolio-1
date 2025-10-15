const cds = require('@sap/cds');

module.exports = async (db) => {
    const { Projects, Skills, Experience, ProjectSkills } = db.entities('portfolio');

    // Sample Projects
    await db.run(INSERT.into(Projects).entries([
        {
            ID: '550e8400-e29b-41d4-a716-446655440001',
            title: 'SAP Fiori Launchpad Customization',
            description: 'Custom Fiori Launchpad with personalized tiles and navigation',
            technology: 'SAP UI5/Fiori',
            status: 'Completed',
            startDate: '2024-01-15',
            endDate: '2024-03-30'
        },
        {
            ID: '550e8400-e29b-41d4-a716-446655440002',
            title: 'CAP-based Microservices Architecture',
            description: 'Cloud Application Programming model for scalable backend services',
            technology: 'SAP CAP',
            status: 'Active',
            startDate: '2024-05-01',
            endDate: null
        },
        {
            ID: '550e8400-e29b-41d4-a716-446655440003',
            title: 'S/4HANA Integration Platform',
            description: 'Integration between S/4HANA and third-party systems using CPI',
            technology: 'SAP CPI',
            status: 'Completed',
            startDate: '2023-08-10',
            endDate: '2024-01-20'
        }
    ]));

    // Sample Skills
    await db.run(INSERT.into(Skills).entries([
        {
            ID: '550e8400-e29b-41d4-a716-446655440011',
            name: 'SAP UI5',
            category: 'Frontend',
            proficiency: 'Expert',
            yearsExperience: 5
        },
        {
            ID: '550e8400-e29b-41d4-a716-446655440012',
            name: 'SAP CAP',
            category: 'Backend',
            proficiency: 'Advanced',
            yearsExperience: 3
        },
        {
            ID: '550e8400-e29b-41d4-a716-446655440013',
            name: 'TypeScript',
            category: 'Programming',
            proficiency: 'Expert',
            yearsExperience: 4
        },
        {
            ID: '550e8400-e29b-41d4-a716-446655440014',
            name: 'OData',
            category: 'API',
            proficiency: 'Advanced',
            yearsExperience: 4
        }
    ]));

    // Sample Experience
    await db.run(INSERT.into(Experience).entries([
        {
            ID: '550e8400-e29b-41d4-a716-446655440021',
            company: 'SAP SE',
            position: 'Senior SAP Developer',
            startDate: '2022-01-01',
            endDate: null,
            current: true,
            description: 'Lead development of enterprise SAP solutions using UI5, Fiori, and CAP',
            technologies: 'SAP UI5, Fiori, CAP, TypeScript, OData'
        },
        {
            ID: '550e8400-e29b-41d4-a716-446655440022',
            company: 'Accenture',
            position: 'SAP Consultant',
            startDate: '2020-06-01',
            endDate: '2021-12-31',
            current: false,
            description: 'Implemented SAP S/4HANA solutions for Fortune 500 companies',
            technologies: 'S/4HANA, Fiori, ABAP, CDS Views'
        }
    ]));
};