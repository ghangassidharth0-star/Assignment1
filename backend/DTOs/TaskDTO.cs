using System.ComponentModel.DataAnnotations;

namespace MiniProjectManager.DTOs;

public class CreateTaskDTO
{
    [Required]
    [MinLength(1)]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    public DateTime? DueDate { get; set; }
}

public class UpdateTaskDTO
{
    [MinLength(1)]
    [MaxLength(200)]
    public string? Title { get; set; }

    public DateTime? DueDate { get; set; }

    public bool? IsCompleted { get; set; }
}

public class TaskDTO
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateTime? DueDate { get; set; }
    public bool IsCompleted { get; set; }
    public int ProjectId { get; set; }
}

