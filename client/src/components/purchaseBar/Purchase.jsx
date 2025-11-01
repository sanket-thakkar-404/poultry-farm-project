import PurchaseStockInformation from "./PurchaseStockInformation";
import PurchaseForm from "./PurchaseForm";
function Purchase() {
  return (
    <div>
     <main className="container mx-auto py-6 px-4 mt-3">
      <PurchaseStockInformation/>
      <PurchaseForm/>
     </main>
    </div>
  );
}

export default Purchase;