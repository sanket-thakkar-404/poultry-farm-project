import UpdateCard from "./UpdateCard";

function Updates() {
  return (
    <>
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Updates
          </h1>
          <div className="space-y-4 max-w-2xl mx-auto p-4">
           <UpdateCard
           title="price"
           initialValue="110"
           />
           <UpdateCard
           title="revenue"
           initialValue="1000"
           />
           <UpdateCard
           title="revenue"
           initialValue="1000"
           />
           <UpdateCard
           title="revenue"
           initialValue="1000"
           />
           <UpdateCard
           title="revenue"
           initialValue="1000"
           />
           <UpdateCard
           title="revenue"
           initialValue="1000"
           />
           <UpdateCard
           title="revenue"
            unit="kg" 
           initialValue="1000"
            currencySymbol=""
           />

          </div>
        </div>
      </main>
    </>
  );
}

export default Updates;
