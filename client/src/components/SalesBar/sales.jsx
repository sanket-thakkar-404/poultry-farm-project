import StockInformation from "./StockInformation";
import SalesForm from "./SalesForm";

function Sales() {
  return (
    <>
      <main className="container mx-auto py-6 px-4 mt-3">
        <StockInformation/>
        <SalesForm/>
      </main>
    </>
  );
}

export default Sales;
