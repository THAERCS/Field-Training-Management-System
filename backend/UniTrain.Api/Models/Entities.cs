namespace UniTrain.Api.Models;

public class Department
{
    public int Id { get; set; }
    public required string Code { get; set; }
    public required string NameEn { get; set; }
    public required string NameAr { get; set; }
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<User> Users { get; set; } = [];
}

public class User
{
    public int Id { get; set; }
    public required string Identifier { get; set; } // University ID / Employee ID / CR No / Admin Email
    public required string Email { get; set; }
    public required string PasswordHash { get; set; }
    public required string FullNameEn { get; set; }
    public required string FullNameAr { get; set; }
    public string? Phone { get; set; }
    public UserRole Role { get; set; }
    public AccountStatus Status { get; set; } = AccountStatus.Pending;

    public bool EmailVerified { get; set; }
    public string? EmailVerificationTokenHash { get; set; }
    public DateTime? EmailVerificationExpiresAt { get; set; }
    public string? RejectionReason { get; set; }

    public int? DepartmentId { get; set; }
    public Department? Department { get; set; }

    public string? City { get; set; }
    public decimal? Gpa { get; set; }
    public string? ResidenceAddress { get; set; }
    public string? CompanyName { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastLoginAt { get; set; }
}

public class StoredFile
{
    public int Id { get; set; }
    public required string StoredFileName { get; set; } // Random GUID filename on disk
    public required string OriginalFileName { get; set; }
    public required string ContentType { get; set; }
    public long SizeBytes { get; set; }
    public FileCategory Category { get; set; }

    public int UploadedByUserId { get; set; }
    public User UploadedByUser { get; set; } = null!;
    public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
}

public class TrainingOpportunity
{
    public int Id { get; set; }
    public int CompanyUserId { get; set; }
    public User CompanyUser { get; set; } = null!;

    public required string TitleEn { get; set; }
    public required string TitleAr { get; set; }
    public required string DescriptionEn { get; set; }
    public required string DescriptionAr { get; set; }
    public required string City { get; set; }
    public required string Specialization { get; set; }
    public OpportunityWorkMode WorkMode { get; set; } = OpportunityWorkMode.OnSite;
    public int Seats { get; set; } = 1;
    public DateTime? Deadline { get; set; }

    public OpportunityStatus Status { get; set; } = OpportunityStatus.Open;
    public string? ModerationNote { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }

    public ICollection<TrainingApplication> Applications { get; set; } = [];
}

public class TrainingApplication
{
    public int Id { get; set; }
    public int OpportunityId { get; set; }
    public TrainingOpportunity Opportunity { get; set; } = null!;

    public int StudentUserId { get; set; }
    public User StudentUser { get; set; } = null!;

    public ReviewStatus CompanyStatus { get; set; } = ReviewStatus.Pending;
    public string? CompanyRejectionReason { get; set; }

    public int? SupervisorUserId { get; set; }
    public User? SupervisorUser { get; set; }
    public ReviewStatus SupervisorStatus { get; set; } = ReviewStatus.Pending;
    public string? SupervisorRejectionReason { get; set; }

    public int? CvFileId { get; set; }
    public StoredFile? CvFile { get; set; }

    public DateTime AppliedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
}

public class StudentTask
{
    public int Id { get; set; }
    public int StudentUserId { get; set; }
    public User StudentUser { get; set; } = null!;

    public int? SupervisorUserId { get; set; }
    public User? SupervisorUser { get; set; }

    public required string Title { get; set; }
    public string? Description { get; set; }
    public int WeekNumber { get; set; }
    public DateTime? DueDate { get; set; }
    public TaskItemStatus Status { get; set; } = TaskItemStatus.Pending;

    public string? SubmissionNote { get; set; }
    public int? AttachmentFileId { get; set; }
    public StoredFile? AttachmentFile { get; set; }
    public string? SupervisorFeedback { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? SubmittedAt { get; set; }
    public DateTime? ReviewedAt { get; set; }
}

public class Conversation
{
    public int Id { get; set; }
    public int ParticipantAId { get; set; }
    public User ParticipantA { get; set; } = null!;
    public int ParticipantBId { get; set; }
    public User ParticipantB { get; set; } = null!;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastMessageAt { get; set; }

    public ICollection<Message> Messages { get; set; } = [];
}

public class Message
{
    public int Id { get; set; }
    public int ConversationId { get; set; }
    public Conversation Conversation { get; set; } = null!;

    public int SenderUserId { get; set; }
    public User SenderUser { get; set; } = null!;

    public string? Body { get; set; }
    public int? AttachmentFileId { get; set; }
    public StoredFile? AttachmentFile { get; set; }

    public bool IsRead { get; set; }
    public DateTime SentAt { get; set; } = DateTime.UtcNow;
}

public class AuditLog
{
    public int Id { get; set; }
    public int? ActorUserId { get; set; }
    public User? ActorUser { get; set; }
    public required string Action { get; set; }
    public required string TargetType { get; set; }
    public string? TargetId { get; set; }
    public string? Details { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}