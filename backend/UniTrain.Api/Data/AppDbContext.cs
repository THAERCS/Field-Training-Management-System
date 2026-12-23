using Microsoft.EntityFrameworkCore;
using UniTrain.Api.Models;

namespace UniTrain.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Department> Departments => Set<Department>();
    public DbSet<User> Users => Set<User>();
    public DbSet<StoredFile> StoredFiles => Set<StoredFile>();
    public DbSet<TrainingOpportunity> TrainingOpportunities => Set<TrainingOpportunity>();
    public DbSet<TrainingApplication> TrainingApplications => Set<TrainingApplication>();
    public DbSet<StudentTask> StudentTasks => Set<StudentTask>();
    public DbSet<Conversation> Conversations => Set<Conversation>();
    public DbSet<Message> Messages => Set<Message>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Department>(e =>
        {
            e.HasIndex(x => x.Code).IsUnique();
            e.Property(x => x.Code).HasMaxLength(20);
            e.Property(x => x.NameEn).HasMaxLength(150);
            e.Property(x => x.NameAr).HasMaxLength(150);
        });

        modelBuilder.Entity<User>(e =>
        {
            e.HasIndex(x => x.Identifier).IsUnique();
            e.HasIndex(x => x.Email).IsUnique();
            e.Property(x => x.Identifier).HasMaxLength(80);
            e.Property(x => x.Email).HasMaxLength(180);
            e.Property(x => x.PasswordHash).HasMaxLength(500);
            e.Property(x => x.FullNameEn).HasMaxLength(150);
            e.Property(x => x.FullNameAr).HasMaxLength(150);
            e.Property(x => x.Phone).HasMaxLength(40);
            e.Property(x => x.City).HasMaxLength(60);
            e.Property(x => x.CompanyName).HasMaxLength(160);
            e.Property(x => x.ResidenceAddress).HasMaxLength(250);
            e.Property(x => x.RejectionReason).HasMaxLength(500);
            e.Property(x => x.EmailVerificationTokenHash).HasMaxLength(128);
            e.Property(x => x.Gpa).HasPrecision(5, 2);

            e.HasOne(x => x.Department)
                .WithMany(d => d.Users)
                .HasForeignKey(x => x.DepartmentId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<StoredFile>(e =>
        {
            e.HasIndex(x => x.StoredFileName).IsUnique();
            e.Property(x => x.StoredFileName).HasMaxLength(120);
            e.Property(x => x.OriginalFileName).HasMaxLength(255);
            e.Property(x => x.ContentType).HasMaxLength(120);

            e.HasOne(x => x.UploadedByUser)
                .WithMany()
                .HasForeignKey(x => x.UploadedByUserId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<TrainingOpportunity>(e =>
        {
            e.Property(x => x.TitleEn).HasMaxLength(180);
            e.Property(x => x.TitleAr).HasMaxLength(180);
            e.Property(x => x.DescriptionEn).HasMaxLength(2000);
            e.Property(x => x.DescriptionAr).HasMaxLength(2000);
            e.Property(x => x.City).HasMaxLength(60);
            e.Property(x => x.Specialization).HasMaxLength(60);
            e.Property(x => x.ModerationNote).HasMaxLength(500);

            e.HasOne(x => x.CompanyUser)
                .WithMany()
                .HasForeignKey(x => x.CompanyUserId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<TrainingApplication>(e =>
        {
            e.HasIndex(x => new { x.OpportunityId, x.StudentUserId }).IsUnique();
            e.Property(x => x.CompanyRejectionReason).HasMaxLength(500);
            e.Property(x => x.SupervisorRejectionReason).HasMaxLength(500);

            e.HasOne(x => x.Opportunity)
                .WithMany(o => o.Applications)
                .HasForeignKey(x => x.OpportunityId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.StudentUser)
                .WithMany()
                .HasForeignKey(x => x.StudentUserId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.SupervisorUser)
                .WithMany()
                .HasForeignKey(x => x.SupervisorUserId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.CvFile)
                .WithMany()
                .HasForeignKey(x => x.CvFileId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<StudentTask>(e =>
        {
            e.Property(x => x.Title).HasMaxLength(200);
            e.Property(x => x.Description).HasMaxLength(1500);
            e.Property(x => x.SubmissionNote).HasMaxLength(1500);
            e.Property(x => x.SupervisorFeedback).HasMaxLength(1000);

            e.HasOne(x => x.StudentUser)
                .WithMany()
                .HasForeignKey(x => x.StudentUserId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.SupervisorUser)
                .WithMany()
                .HasForeignKey(x => x.SupervisorUserId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.AttachmentFile)
                .WithMany()
                .HasForeignKey(x => x.AttachmentFileId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Conversation>(e =>
        {
            e.HasIndex(x => new { x.ParticipantAId, x.ParticipantBId }).IsUnique();

            e.HasOne(x => x.ParticipantA)
                .WithMany()
                .HasForeignKey(x => x.ParticipantAId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.ParticipantB)
                .WithMany()
                .HasForeignKey(x => x.ParticipantBId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Message>(e =>
        {
            e.Property(x => x.Body).HasMaxLength(2000);

            e.HasOne(x => x.Conversation)
                .WithMany(c => c.Messages)
                .HasForeignKey(x => x.ConversationId)
                .OnDelete(DeleteBehavior.Cascade);

            e.HasOne(x => x.SenderUser)
                .WithMany()
                .HasForeignKey(x => x.SenderUserId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.AttachmentFile)
                .WithMany()
                .HasForeignKey(x => x.AttachmentFileId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<AuditLog>(e =>
        {
            e.Property(x => x.Action).HasMaxLength(100);
            e.Property(x => x.TargetType).HasMaxLength(80);
            e.Property(x => x.TargetId).HasMaxLength(80);
            e.Property(x => x.Details).HasMaxLength(1000);

            e.HasOne(x => x.ActorUser)
                .WithMany()
                .HasForeignKey(x => x.ActorUserId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}