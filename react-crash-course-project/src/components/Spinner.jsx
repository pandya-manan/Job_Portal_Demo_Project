import { ClipLoader } from 'react-spinners';

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <ClipLoader
        color="#4338ca"
        size={150}
      />
    </div>
  );
};

export default Spinner;