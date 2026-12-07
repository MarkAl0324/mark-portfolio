// Root app

const { useState: useS, useCallback: useC, useRef: useRf } = React;

function App() {
  // One project dialog for the whole page: the hero, the work rows and the video
  // section all open projects by id.
  const [openId, setOpenId] = useS(null);
  const [closing, setClosing] = useS(false);
  const timer = useRf(null);
  // Closing waits for the dialog's exit to finish before it unmounts.
  const close = useC(() => {
    if (!motionOK()) { setOpenId(null); return; }
    setClosing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setOpenId(null); setClosing(false); }, 200);
  }, []);
  const open = useC((id) => {
    clearTimeout(timer.current);
    setClosing(false);
    setOpenId(id);
  }, []);
  const project = openId ? projectById(openId) : null;

  return (
    <div className="page">
      <Nav />
      <main>
        <Hero onOpen={open} />
        <WorkSection onOpen={open} />
        <WorkflowsSection />
        <VideoSection onOpen={open} />
        <ExperienceSection />
        <ContactSection />
      </main>
      {project && <ProjectModal key={project.id} p={project} onClose={close} closing={closing} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
