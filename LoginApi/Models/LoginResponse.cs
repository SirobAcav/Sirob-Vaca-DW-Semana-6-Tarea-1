namespace LoginApi.Models
{
    public class LoginResponse
    {
        public bool Success { get; set; }
        public string NombreUsuario { get; set; } = string.Empty;
        public string Mensaje { get; set; } = string.Empty;
    }
}