
import { Link } from "react-router-dom";
import Modal from "../components/ui/Modal";
const EmailConfirm = () => {
  return (
    <div className="max-w-6xl m-auto">
      <Modal
        isOpen={true}
        onClose={() => {}}
        title="Email successfully confirmed!"
      >

        <h1 className="text-center text-5xl pb-4"> 👍</h1>
        <p className="text-center text-lg text-green-600">You can now sign in to book your sessions!</p>

       <div className="grid ">
         <Link className="w-full text-center py-3 rounded-lg mt-10 bg-blue-700 text-white" to={"/login"}> Continue to sign in </Link>
       </div>
      </Modal>
    </div>
  );
};

export default EmailConfirm;
