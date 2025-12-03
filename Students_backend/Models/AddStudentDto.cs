///Models/AddStudentDto.cs

namespace StudentAPI.Models
{
    public class AddStudentDto
    {
        public string Name { get; set; } = null!;
        public int Age { get; set; }
        public string Class { get; set; } = null!;
    }
}
