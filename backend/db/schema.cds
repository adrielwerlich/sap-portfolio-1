namespace portfolio;

entity Projects {
    key ID          : UUID;
    title           : String(100);
    description     : String(500);
    technology      : String(50);
    status          : String(20) enum { Draft; Active; Completed };
    startDate       : Date;
    endDate         : Date;
    createdAt       : Timestamp;
    modifiedAt      : Timestamp;
    skills          : Composition of many ProjectSkills on skills.project = $self;
}

entity ProjectSkills {
    key ID      : UUID;
    project     : Association to Projects;
    skill       : String(50);
    level       : String(20) enum { Beginner; Intermediate; Advanced; Expert };
    createdAt   : Timestamp;
    modifiedAt  : Timestamp;
}

entity Skills {
    key ID          : UUID;
    name            : String(50);
    category        : String(30);
    proficiency     : String(20) enum { Beginner; Intermediate; Advanced; Expert };
    yearsExperience : Integer;
    createdAt       : Timestamp;
    modifiedAt      : Timestamp;
}

entity Experience {
    key ID          : UUID;
    company         : String(100);
    position        : String(100);
    startDate       : Date;
    endDate         : Date;
    description     : String(1000);
    technologies    : String(200);
    current         : Boolean default false;
    createdAt       : Timestamp;
    modifiedAt      : Timestamp;
}