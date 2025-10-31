using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniProjectManager.Data;
using MiniProjectManager.DTOs;
using System.Security.Claims;

namespace MiniProjectManager.Controllers;

[ApiController]
[Route("api/v1")]
[Authorize]
public class ScheduleController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ScheduleController(ApplicationDbContext context)
    {
        _context = context;
    }

    private int GetCurrentUserId()
    {
        return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }

    [HttpPost("projects/{projectId}/schedule")]
    public async Task<ActionResult<ScheduleResponseDTO>> ScheduleProject(int projectId, [FromBody] ScheduleRequestDTO? request = null)
    {
        var userId = GetCurrentUserId();
        var project = await _context.Projects
            .Include(p => p.Tasks)
            .FirstOrDefaultAsync(p => p.Id == projectId && p.UserId == userId);

        if (project == null)
        {
            return NotFound(new { message = "Project not found." });
        }

        var hoursPerDay = request?.HoursPerDay ?? 8;
        var startDate = request?.StartDate?.Date ?? DateTime.UtcNow.Date;

        // Get incomplete tasks, ordered by due date (if available) or creation order
        var incompleteTasks = project.Tasks
            .Where(t => !t.IsCompleted)
            .OrderBy(t => t.DueDate ?? DateTime.MaxValue)
            .ToList();

        if (!incompleteTasks.Any())
        {
            return Ok(new ScheduleResponseDTO
            {
                ProjectId = project.Id,
                ProjectTitle = project.Title,
                StartDate = startDate,
                EndDate = startDate,
                TotalEstimatedHours = 0,
                ScheduledTasks = new List<ScheduledTaskDTO>()
            });
        }

        // Calculate estimated hours per task (simplified: assume 2 hours per task)
        // In a real scenario, this could be based on task complexity, title length, etc.
        var estimatedHoursPerTask = 2;
        var scheduledTasks = new List<ScheduledTaskDTO>();
        var currentDate = startDate;
        var currentDayHours = 0;

        foreach (var task in incompleteTasks)
        {
            // If current day is full, move to next day
            if (currentDayHours + estimatedHoursPerTask > hoursPerDay)
            {
                currentDate = currentDate.AddDays(1);
                currentDayHours = 0;
            }

            // If task has a due date and it's in the past, schedule it as soon as possible
            if (task.DueDate.HasValue && task.DueDate.Value.Date < currentDate)
            {
                currentDate = task.DueDate.Value.Date;
                currentDayHours = 0;
            }

            scheduledTasks.Add(new ScheduledTaskDTO
            {
                TaskId = task.Id,
                Title = task.Title,
                ScheduledDate = currentDate,
                EstimatedHours = estimatedHoursPerTask
            });

            currentDayHours += estimatedHoursPerTask;
        }

        var endDate = scheduledTasks.Any() ? scheduledTasks.Max(t => t.ScheduledDate) : startDate;
        var totalEstimatedHours = incompleteTasks.Count * estimatedHoursPerTask;

        var response = new ScheduleResponseDTO
        {
            ProjectId = project.Id,
            ProjectTitle = project.Title,
            StartDate = startDate,
            EndDate = endDate,
            TotalEstimatedHours = totalEstimatedHours,
            ScheduledTasks = scheduledTasks
        };

        return Ok(response);
    }
}

