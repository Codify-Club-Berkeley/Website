import React, { useEffect, useRef } from "react";
import "./ProjectCarousel.css";

// how fast the projects move across the screen (pixels per second)
const SCROLL_SPEED = 35;

function ProjectCard({ project, hidden }) {
  return (
    <div className="project-strip-card">
      <div className="project-strip-logo">
        {project.imgSource && (
          <img
            src={project.imgSource}
            alt={hidden ? "" : project.projectTitle}
          />
        )}
      </div>
      <p className="project-strip-title">{project.projectTitle}</p>
      <p className="project-strip-description">{project.shortDescription}</p>
      {project.technologies.length > 0 && (
        <p className="project-strip-tech">
          Technologies: {project.technologies.join(", ")}
        </p>
      )}
    </div>
  );
}

function ProjectCarousel({ projects }) {
  const trackRef = useRef(null);
  const groupRef = useRef(null);

  // same idea as the photo strip: scroll time is based on how wide one set of
  // projects is, so the speed stays the same on every screen size
  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const updateDuration = () => {
      const groupWidth = group.getBoundingClientRect().width;
      if (groupWidth > 0) {
        track.style.setProperty(
          "--project-scroll-duration",
          `${groupWidth / SCROLL_SPEED}s`
        );
      }
    };

    const observer = new ResizeObserver(updateDuration);
    observer.observe(group);
    updateDuration();

    return () => observer.disconnect();
  }, []);

  return (
    <div className="project-strip" role="region" aria-label="Codify projects">
      <div ref={trackRef} className="project-strip-track">
        <div ref={groupRef} className="project-strip-group">
          {projects.map((project) => (
            <ProjectCard key={project.projectTitle} project={project} />
          ))}
        </div>

        {/* second copy of the projects so the loop never has a gap */}
        <div className="project-strip-group" aria-hidden="true">
          {projects.map((project) => (
            <ProjectCard key={project.projectTitle} project={project} hidden />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectCarousel;
