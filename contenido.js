/* AQUÍ AGREGAS TUS IMÁGENES Y REELS. No hace falta tocar index.html.
   1. Sube las imágenes a la carpeta "img" de tu repositorio.
   2. Escribe el nombre exacto entre comillas, separados por comas.
      Mayúsculas y extensión importan: "Post1.JPG" no es igual a "post1.jpg".
   3. En "reels" pega el enlace completo de TikTok o YouTube.
      TikTok: https://www.tiktok.com/@cuenta/video/1234567890
      YouTube: https://www.youtube.com/shorts/XXXXXXXXXXX
   Ejemplo:
      posts: ["baterias-1.jpg", "baterias-2.jpg"],
      reels: ["https://www.youtube.com/shorts/XXXXXXXXXXX"]
   Lo que dejes vacío se queda como está ahora. */

var CONTENIDO = {

  /* Imágenes de la portada, en orden (hasta 12). Ideal: 1080 x 1440 px */
  portada: [],

  /* "principal" es la imagen grande de cada proyecto.
     Si pones "posts", reemplazan a las imágenes actuales de la galería. */
  "social-baterias": { principal: "", posts: [], reels: [] },
  "social-gedk":     { principal: "", posts: [], reels: [] },
  "web-baterias":    { principal: "", posts: [], reels: [] },
  "branding-gedk":   { principal: "", posts: [], reels: [] },
  "ama-fisa":        { principal: "", posts: [], reels: [] },
  "campanas-upn":    { principal: "", posts: [], reels: [] }
};
