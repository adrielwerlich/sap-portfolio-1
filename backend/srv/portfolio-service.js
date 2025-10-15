const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    const { Projects, Skills, Experience } = this.entities;

    // Add custom actions
    this.on('getProjectStats', async (req) => {
        const projects = await SELECT.from(Projects);
        return {
            total: projects.length,
            completed: projects.filter(p => p.status === 'Completed').length,
            active: projects.filter(p => p.status === 'Active').length,
            draft: projects.filter(p => p.status === 'Draft').length
        };
    });
});