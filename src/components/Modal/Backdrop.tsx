interface BackdropProps {
  closeModal: () => void;
}

const Backdrop = ({ closeModal }: BackdropProps) => (
  <div className="backdrop" onClick={closeModal}></div>
);

export default Backdrop;
