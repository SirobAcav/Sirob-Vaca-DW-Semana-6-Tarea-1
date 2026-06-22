using Microsoft.AspNetCore.Mvc;
using LoginApi.Models;

namespace LoginApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private static readonly List<(string Usuario, string Password)> Usuarios = new()
        {
            ("Sirob", "Sirob123"),
            ("admin", "1234"),
            ("Angel", "Terry")
        };

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            var usuarioEncontrado = Usuarios.FirstOrDefault(u =>
                u.Usuario == request.Usuario &&
                u.Password == request.Password);

            if (!string.IsNullOrEmpty(usuarioEncontrado.Usuario))
            {
                return Ok(new LoginResponse
                {
                    Success = true,
                    NombreUsuario = usuarioEncontrado.Usuario,
                    Mensaje = "Login correcto"
                });
            }

            return Unauthorized(new LoginResponse
            {
                Success = false,
                NombreUsuario = "",
                Mensaje = "Usuario o contraseña incorrectos"
            });
        }

        [HttpGet("validar-sesion")]
        public IActionResult ValidarSesion([FromQuery] string usuario)
        {
            bool existeUsuario = Usuarios.Any(u => u.Usuario == usuario);

            if (existeUsuario)
            {
                return Ok(new
                {
                    success = true,
                    mensaje = "Sesión válida"
                });
            }

            return Unauthorized(new
            {
                success = false,
                mensaje = "Sesión no válida"
            });
        }
    }
}