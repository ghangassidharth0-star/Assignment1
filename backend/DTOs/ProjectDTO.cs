using System.ComponentModel.DataAnnotations;

namespace MiniProjectManager.DTOs;

public class CreateProjectDTO
{
    [Required]
    [MinLength(3)]
    [MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Description { get; set; }
}

public class ProjectDTO
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime CreatedAt { get; set; }
    public int UserId { get; set; }
    public int TaskCount { get; set; }
}

