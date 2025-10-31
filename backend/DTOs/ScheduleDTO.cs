namespace MiniProjectManager.DTOs;

public class ScheduleRequestDTO
{
    public int? HoursPerDay { get; set; } = 8;
    public DateTime? StartDate { get; set; }
}

public class ScheduledTaskDTO
{
    public int TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateTime ScheduledDate { get; set; }
    public int EstimatedHours { get; set; }
}

public class ScheduleResponseDTO
{
    public int ProjectId { get; set; }
    public string ProjectTitle { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public int TotalEstimatedHours { get; set; }
    public List<ScheduledTaskDTO> ScheduledTasks { get; set; } = new();
}

