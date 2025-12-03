///Models/UpdateStudentDto

namespace StudentAPI.Models
{
    public class UpdateStudentDto
    {
        public string Name { get; set; } = null!;
        public int Age { get; set; }
        public string Class { get; set; } = null!;
    }
}
