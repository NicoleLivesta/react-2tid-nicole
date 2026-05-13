import { Link } from "react-router-dom";

export default function ErrorPage({ 
  code = "404", 
  message = "Page Not Found", 
  image 
}) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center">
      
      {/* Image (optional) */}
      {image && (
        <img src={image} alt="error" className="w-64 mb-6" />
      )}

      {/* Code */}
      <h1 className="text-6xl font-bold text-merah">{code}</h1>

      {/* Message */}
      <p className="text-gray-500 mt-2 text-lg">{message}</p>

      {/* Button back */}
      <Link 
        to="/" 
        className="mt-6 bg-hijau text-white px-5 py-2 rounded-lg"
      >
        Back to Dashboard
      </Link>

    </div>
  );
}