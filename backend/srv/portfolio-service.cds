using portfolio from '../db/schema';

service PortfolioService {
    @readonly entity Projects as projection on portfolio.Projects;
    @readonly entity Skills as projection on portfolio.Skills;
    @readonly entity Experience as projection on portfolio.Experience;
    @readonly entity ProjectSkills as projection on portfolio.ProjectSkills;
}