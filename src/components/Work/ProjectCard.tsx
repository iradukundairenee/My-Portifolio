import { useState } from 'react';
import ProjectPopup from './ProjectPopup';
import type { Project } from '../Modal/Modal';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const [showPopup, setShowPopup] = useState(false);

  const closeModal = () => {
    setShowPopup(false);
  };

  return (
    <li>
      <div className="magic-wall_item lazyload">
        <img src={project.img[1]} alt={`${project.title} preview`} />
        <div className="hover-conteent"></div>
        <button
          type="button"
          className="colorbox"
          aria-label={`Open ${project.title} details`}
          onClick={() => setShowPopup(true)}
        />
      </div>
      {showPopup && <ProjectPopup project={project} closeModal={closeModal} />}
    </li>
  );
};

export default ProjectCard;
