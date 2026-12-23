using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace UniTrain.Api.Migrations;

/// <inheritdoc />
public partial class _20261223154506_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Departments",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                Code = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                NameEn = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                NameAr = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                IsActive = table.Column<bool>(type: "bit", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Departments", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "Users",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                Identifier = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                Email = table.Column<string>(type: "nvarchar(180)", maxLength: 180, nullable: false),
                PasswordHash = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                FullNameEn = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                FullNameAr = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                Phone = table.Column<string>(type: "nvarchar(40)", maxLength: 40, nullable: true),
                Role = table.Column<int>(type: "int", nullable: false),
                Status = table.Column<int>(type: "int", nullable: false),
                EmailVerified = table.Column<bool>(type: "bit", nullable: false),
                EmailVerificationTokenHash = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                EmailVerificationExpiresAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                RejectionReason = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                DepartmentId = table.Column<int>(type: "int", nullable: true),
                City = table.Column<string>(type: "nvarchar(60)", maxLength: 60, nullable: true),
                Gpa = table.Column<decimal>(type: "decimal(5,2)", precision: 5, scale: 2, nullable: true),
                ResidenceAddress = table.Column<string>(type: "nvarchar(250)", maxLength: 250, nullable: true),
                CompanyName = table.Column<string>(type: "nvarchar(160)", maxLength: 160, nullable: true),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                LastLoginAt = table.Column<DateTime>(type: "datetime2", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Users", x => x.Id);
                table.ForeignKey(
                    name: "FK_Users_Departments_DepartmentId",
                    column: x => x.DepartmentId,
                    principalTable: "Departments",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "AuditLogs",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                ActorUserId = table.Column<int>(type: "int", nullable: true),
                Action = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                TargetType = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                TargetId = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: true),
                Details = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AuditLogs", x => x.Id);
                table.ForeignKey(
                    name: "FK_AuditLogs_Users_ActorUserId",
                    column: x => x.ActorUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Conversations",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                ParticipantAId = table.Column<int>(type: "int", nullable: false),
                ParticipantBId = table.Column<int>(type: "int", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                LastMessageAt = table.Column<DateTime>(type: "datetime2", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Conversations", x => x.Id);
                table.ForeignKey(
                    name: "FK_Conversations_Users_ParticipantAId",
                    column: x => x.ParticipantAId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Conversations_Users_ParticipantBId",
                    column: x => x.ParticipantBId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "StoredFiles",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                StoredFileName = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                OriginalFileName = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                ContentType = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                SizeBytes = table.Column<long>(type: "bigint", nullable: false),
                Category = table.Column<int>(type: "int", nullable: false),
                UploadedByUserId = table.Column<int>(type: "int", nullable: false),
                UploadedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_StoredFiles", x => x.Id);
                table.ForeignKey(
                    name: "FK_StoredFiles_Users_UploadedByUserId",
                    column: x => x.UploadedByUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "TrainingOpportunities",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                CompanyUserId = table.Column<int>(type: "int", nullable: false),
                TitleEn = table.Column<string>(type: "nvarchar(180)", maxLength: 180, nullable: false),
                TitleAr = table.Column<string>(type: "nvarchar(180)", maxLength: 180, nullable: false),
                DescriptionEn = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: false),
                DescriptionAr = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: false),
                City = table.Column<string>(type: "nvarchar(60)", maxLength: 60, nullable: false),
                Specialization = table.Column<string>(type: "nvarchar(60)", maxLength: 60, nullable: false),
                WorkMode = table.Column<int>(type: "int", nullable: false),
                Seats = table.Column<int>(type: "int", nullable: false),
                Deadline = table.Column<DateTime>(type: "datetime2", nullable: true),
                Status = table.Column<int>(type: "int", nullable: false),
                ModerationNote = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_TrainingOpportunities", x => x.Id);
                table.ForeignKey(
                    name: "FK_TrainingOpportunities_Users_CompanyUserId",
                    column: x => x.CompanyUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Messages",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                ConversationId = table.Column<int>(type: "int", nullable: false),
                SenderUserId = table.Column<int>(type: "int", nullable: false),
                Body = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                AttachmentFileId = table.Column<int>(type: "int", nullable: true),
                IsRead = table.Column<bool>(type: "bit", nullable: false),
                SentAt = table.Column<DateTime>(type: "datetime2", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Messages", x => x.Id);
                table.ForeignKey(
                    name: "FK_Messages_Conversations_ConversationId",
                    column: x => x.ConversationId,
                    principalTable: "Conversations",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Messages_StoredFiles_AttachmentFileId",
                    column: x => x.AttachmentFileId,
                    principalTable: "StoredFiles",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Messages_Users_SenderUserId",
                    column: x => x.SenderUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "StudentTasks",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                StudentUserId = table.Column<int>(type: "int", nullable: false),
                SupervisorUserId = table.Column<int>(type: "int", nullable: true),
                Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                Description = table.Column<string>(type: "nvarchar(1500)", maxLength: 1500, nullable: true),
                WeekNumber = table.Column<int>(type: "int", nullable: false),
                DueDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                Status = table.Column<int>(type: "int", nullable: false),
                SubmissionNote = table.Column<string>(type: "nvarchar(1500)", maxLength: 1500, nullable: true),
                AttachmentFileId = table.Column<int>(type: "int", nullable: true),
                SupervisorFeedback = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                SubmittedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                ReviewedAt = table.Column<DateTime>(type: "datetime2", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_StudentTasks", x => x.Id);
                table.ForeignKey(
                    name: "FK_StudentTasks_StoredFiles_AttachmentFileId",
                    column: x => x.AttachmentFileId,
                    principalTable: "StoredFiles",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_StudentTasks_Users_StudentUserId",
                    column: x => x.StudentUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_StudentTasks_Users_SupervisorUserId",
                    column: x => x.SupervisorUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "TrainingApplications",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                OpportunityId = table.Column<int>(type: "int", nullable: false),
                StudentUserId = table.Column<int>(type: "int", nullable: false),
                CompanyStatus = table.Column<int>(type: "int", nullable: false),
                CompanyRejectionReason = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                SupervisorUserId = table.Column<int>(type: "int", nullable: true),
                SupervisorStatus = table.Column<int>(type: "int", nullable: false),
                SupervisorRejectionReason = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                CvFileId = table.Column<int>(type: "int", nullable: true),
                AppliedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_TrainingApplications", x => x.Id);
                table.ForeignKey(
                    name: "FK_TrainingApplications_StoredFiles_CvFileId",
                    column: x => x.CvFileId,
                    principalTable: "StoredFiles",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_TrainingApplications_TrainingOpportunities_OpportunityId",
                    column: x => x.OpportunityId,
                    principalTable: "TrainingOpportunities",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_TrainingApplications_Users_StudentUserId",
                    column: x => x.StudentUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_TrainingApplications_Users_SupervisorUserId",
                    column: x => x.SupervisorUserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateIndex(
            name: "IX_AuditLogs_ActorUserId",
            table: "AuditLogs",
            column: "ActorUserId");

        migrationBuilder.CreateIndex(
            name: "IX_Conversations_ParticipantAId_ParticipantBId",
            table: "Conversations",
            columns: new[] { "ParticipantAId", "ParticipantBId" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Conversations_ParticipantBId",
            table: "Conversations",
            column: "ParticipantBId");

        migrationBuilder.CreateIndex(
            name: "IX_Departments_Code",
            table: "Departments",
            column: "Code",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Messages_AttachmentFileId",
            table: "Messages",
            column: "AttachmentFileId");

        migrationBuilder.CreateIndex(
            name: "IX_Messages_ConversationId",
            table: "Messages",
            column: "ConversationId");

        migrationBuilder.CreateIndex(
            name: "IX_Messages_SenderUserId",
            table: "Messages",
            column: "SenderUserId");

        migrationBuilder.CreateIndex(
            name: "IX_StoredFiles_StoredFileName",
            table: "StoredFiles",
            column: "StoredFileName",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_StoredFiles_UploadedByUserId",
            table: "StoredFiles",
            column: "UploadedByUserId");

        migrationBuilder.CreateIndex(
            name: "IX_StudentTasks_AttachmentFileId",
            table: "StudentTasks",
            column: "AttachmentFileId");

        migrationBuilder.CreateIndex(
            name: "IX_StudentTasks_StudentUserId",
            table: "StudentTasks",
            column: "StudentUserId");

        migrationBuilder.CreateIndex(
            name: "IX_StudentTasks_SupervisorUserId",
            table: "StudentTasks",
            column: "SupervisorUserId");

        migrationBuilder.CreateIndex(
            name: "IX_TrainingApplications_CvFileId",
            table: "TrainingApplications",
            column: "CvFileId");

        migrationBuilder.CreateIndex(
            name: "IX_TrainingApplications_OpportunityId_StudentUserId",
            table: "TrainingApplications",
            columns: new[] { "OpportunityId", "StudentUserId" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_TrainingApplications_StudentUserId",
            table: "TrainingApplications",
            column: "StudentUserId");

        migrationBuilder.CreateIndex(
            name: "IX_TrainingApplications_SupervisorUserId",
            table: "TrainingApplications",
            column: "SupervisorUserId");

        migrationBuilder.CreateIndex(
            name: "IX_TrainingOpportunities_CompanyUserId",
            table: "TrainingOpportunities",
            column: "CompanyUserId");

        migrationBuilder.CreateIndex(
            name: "IX_Users_DepartmentId",
            table: "Users",
            column: "DepartmentId");

        migrationBuilder.CreateIndex(
            name: "IX_Users_Email",
            table: "Users",
            column: "Email",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Users_Identifier",
            table: "Users",
            column: "Identifier",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "AuditLogs");

        migrationBuilder.DropTable(
            name: "Messages");

        migrationBuilder.DropTable(
            name: "StudentTasks");

        migrationBuilder.DropTable(
            name: "TrainingApplications");

        migrationBuilder.DropTable(
            name: "Conversations");

        migrationBuilder.DropTable(
            name: "StoredFiles");

        migrationBuilder.DropTable(
            name: "TrainingOpportunities");

        migrationBuilder.DropTable(
            name: "Users");

        migrationBuilder.DropTable(
            name: "Departments");
    }
}
