export default function PageHeader({ 
  title = "Dashboard", 
  breadcrumb = ["Dashboard", "Order List"], 
  children 
}) {

  const breadcrumbItems = Array.isArray(breadcrumb)
    ? breadcrumb
    : breadcrumb.split(" / ");

  return (
    <div className="flex items-center justify-between p-4">
      
      {/* Left */}
      <div className="flex flex-col">
        <span className="text-3xl font-semibold">
          {title}
        </span>

        <div className="flex items-center font-medium space-x-2 mt-2 text-gray-500">
          {breadcrumbItems.map((item, index) => (
            <span key={index}>
              {item}
              {index < breadcrumbItems.length - 1 && " / "}
            </span>
          ))}
        </div>
      </div>

      {/* Right */}
      <div>
        {children}
      </div>

    </div>
  );
}