namespace UniTrain.Api.Models;

public enum UserRole
{
    Student = 1,
    Supervisor = 2,
    Company = 3,
    Admin = 4
}

public enum AccountStatus
{
    Pending = 0,
    Active = 1,
    Suspended = 2,
    Rejected = 3
}

public enum OpportunityWorkMode
{
    OnSite = 1,
    Hybrid = 2,
    Remote = 3
}

public enum OpportunityStatus
{
    Open = 1,
    Closed = 2,
    HiddenByAdmin = 3
}

public enum ReviewStatus
{
    Pending = 0,
    Approved = 1,
    Rejected = 2
}

public enum TaskItemStatus
{
    Pending = 0,
    Submitted = 1,
    Reviewed = 2,
    Rejected = 3
}

public enum FileCategory
{
    Cv = 1,
    TaskReport = 2,
    ChatAttachment = 3,
    Agreement = 4
}