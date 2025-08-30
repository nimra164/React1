function Listings() {
  const properties = [
    { id: 1, name: "Luxury Villa", price: "$500,000", location: "New York" },
    { id: 2, name: "Modern Apartment", price: "$200,000", location: "Los Angeles" },
    { id: 3, name: "Beach House", price: "$750,000", location: "Miami" },
  ];

  return (
    <div className="page">
      <h1>Available Properties</h1>
      <div className="listings">
        {properties.map((property) => (
          <div className="card" key={property.id}>
            <h2>{property.name}</h2>
            <p>{property.location}</p>
            <p>{property.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Listings;
