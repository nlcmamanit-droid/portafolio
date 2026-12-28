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
  portada: ["baterias-1.jpg","fisa.png","portada-5.png","gedk-bolso.jpg", "webbat.jpeg","gedk-logo.png", "portada-2.jpg",
            "valla.webp","portada-1.png", "amaq-4.png","flyer.png", "ama-2.png", "fisa.png", "baterias-7.jpg"],

  /* "principal" es la imagen grande de cada proyecto.
     Si pones "posts", reemplazan a las imágenes actuales de la galería. */
  "social-baterias": { principal: "portada-1.png",  posts: ["baterias-1.jpg", "baterias-2.jpg", "baterias-3.jpg", "baterias-4.jpg", "baterias-5.jpg", "baterias-6.jpg", "baterias-7.jpg","baterias-8.jpg"],
  reels: ["https://www.tiktok.com/@bateriasaltoque/video/7466203641771281670?is_from_webapp=1&sender_device=pc&web_id=7425162966016935430", "https://www.tiktok.com/@bateriasaltoque/video/7691087832579968264?is_from_webapp=1&sender_device=pc&web_id=7425162966016935430", 
          "https://www.tiktok.com/@bateriasaltoque/video/7552301385086176520?is_from_webapp=1&sender_device=pc&web_id=7425162966016935430", "https://www.tiktok.com/@bateriasaltoque/video/7546012777886911762?is_from_webapp=1&sender_device=pc&web_id=7425162966016935430"] },
  "social-gedk":     { principal: "portada-2.jpg", posts: ["gedk-1.png", "gedk-2.png", "gedk-3.png", "gedk-4.png", "gedk-5.png", "gedk-6.png", "gedk-7.png", "gedk-8.png"], reels: [] },
  "web-baterias":    { principal: "", posts: [], reels: [] },
  "branding-gedk":   { principal: "", posts: [], reels: [] },
  "ama-fisa":        { principal: "", posts: [], reels: [] },
  "campanas-upn":    { principal: "", posts: [], reels: [] }
};
