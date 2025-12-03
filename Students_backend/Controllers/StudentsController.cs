///Controllers/StudentsController.cs

using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentAPI.Data;
using StudentAPI.Models;

namespace StudentAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly StudentDbContext _db;

        public StudentsController(StudentDbContext db)
        {
            _db = db;
        }

        // GET: api/students
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _db.Students.AsNoTracking().ToListAsync();
            return Ok(list);
        }

        // GET: api/students/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var student = await _db.Students.FindAsync(id);
            if (student is null) return NotFound();
            return Ok(student);
        }

        // POST: api/students
        [HttpPost]
        public async Task<IActionResult> Create(AddStudentDto dto)
        {
            var student = new Student
            {
                Name = dto.Name,
                Age = dto.Age,
                Class = dto.Class
            };

            _db.Students.Add(student);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = student.Id }, student);
        }

        // PUT: api/students/{id}
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, UpdateStudentDto dto)
        {
            var student = await _db.Students.FindAsync(id);
            if (student is null) return NotFound();

            student.Name = dto.Name;
            student.Age = dto.Age;
            student.Class = dto.Class;

            await _db.SaveChangesAsync();
            return Ok(student);
        }

        // DELETE: api/students/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var student = await _db.Students.FindAsync(id);
            if (student is null) return NotFound();

            _db.Students.Remove(student);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
