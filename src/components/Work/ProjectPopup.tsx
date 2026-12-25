import ReactDOM from 'react-dom';
import Backdrop from '../Modal/Backdrop';
import Modal from '../Modal/Modal';
import type { Project } from '../Modal/Modal';

interface ProjectPopupProps {
  project: Project;
  closeModal: () => void;
}

const ProjectPopup = ({ project, closeModal }: ProjectPopupProps) => {
  const backdropRoot = document.getElementById('backdrop-root');
  const modalRoot = document.getElementById('modal-root');
  if (!backdropRoot || !modalRoot) return null;

  return (
  <>
    {ReactDOM.createPortal(
      <Backdrop closeModal={closeModal} />,
      backdropRoot
    )}

    {ReactDOM.createPortal(
      <Modal project={project} closeModal={closeModal} />,
      modalRoot
    )}
  </>
  );
};

export default ProjectPopup;
