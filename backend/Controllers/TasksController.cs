using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniProjectManager.Data;
using MiniProjectManager.DTOs;
using System.Security.Claims;

namespace MiniProjectManager.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TasksController(ApplicationDbContext context)
    {
        _context = context;
    }

    private int GetCurrentUserId()
    {
        return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }


    [HttpGet("{taskId}")]
    public async Task<ActionResult<TaskDTO>> GetTask(int taskId)
    {
        var userId = GetCurrentUserId();
        var task = await _context.Tasks
            .Include(t => t.Project)
            .Where(t => t.Id == taskId && t.Project.UserId == userId)
            .Select(t => new TaskDTO
            {
                Id = t.Id,
                Title = t.Title,
                DueDate = t.DueDate,
                IsCompleted = t.IsCompleted,
                ProjectId = t.ProjectId
            })
            .FirstOrDefaultAsync();

        if (task == null)
        {
            return NotFound(new { message = "Task not found." });
        }

        return Ok(task);
    }

    [HttpPut("{taskId}")]
    public async Task<ActionResult<TaskDTO>> UpdateTask(int taskId, [FromBody] UpdateTaskDTO updateTaskDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var userId = GetCurrentUserId();
        var task = await _context.Tasks
            .Include(t => t.Project)
            .FirstOrDefaultAsync(t => t.Id == taskId && t.Project.UserId == userId);

        if (task == null)
        {
            return NotFound(new { message = "Task not found." });
        }

        if (!string.IsNullOrEmpty(updateTaskDto.Title))
        {
            task.Title = updateTaskDto.Title;
        }

        if (updateTaskDto.DueDate.HasValue)
        {
            task.DueDate = updateTaskDto.DueDate;
        }

        if (updateTaskDto.IsCompleted.HasValue)
        {
            task.IsCompleted = updateTaskDto.IsCompleted.Value;
        }

        await _context.SaveChangesAsync();

        var taskDto = new TaskDTO
        {
            Id = task.Id,
            Title = task.Title,
            DueDate = task.DueDate,
            IsCompleted = task.IsCompleted,
            ProjectId = task.ProjectId
        };

        return Ok(taskDto);
    }

    [HttpDelete("{taskId}")]
    public async Task<IActionResult> DeleteTask(int taskId)
    {
        var userId = GetCurrentUserId();
        var task = await _context.Tasks
            .Include(t => t.Project)
            .FirstOrDefaultAsync(t => t.Id == taskId && t.Project.UserId == userId);

        if (task == null)
        {
            return NotFound(new { message = "Task not found." });
        }

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

