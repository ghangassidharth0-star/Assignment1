using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MiniProjectManager.Models;

public class Task
{
    public int Id { get; set; }

    [Required]
    [MinLength(1)]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    public DateTime? DueDate { get; set; }

    public bool IsCompleted { get; set; } = false;

    // Foreign key
    public int ProjectId { get; set; }

    // Navigation properties
    [ForeignKey("ProjectId")]
    public Project Project { get; set; } = null!;
}

