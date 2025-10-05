import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Resilience from './pages/Resilience';
import HealthBehavior from './pages/HealthBehavior';
import DataComparison from './pages/DataComparison';
import InjuryPrevention from './pages/InjuryPrevention';
import InternetSafety from './pages/InternetSafety';
import Nutrition from './pages/Nutrition';
import PersonalHealth from './pages/PersonalHealth';
import PreventionAndControl from './pages/PreventionandControl';
import SubstanceAbuse from './pages/SubstanceAbuse';
import ChildTrafficking from './pages/ChildTrafficking';
import TeenDatingViolence from './pages/TeenDatingViolence';
import ResiliencyEducation from './pages/ResiliencyEducation';
import SexualAbstinence from './pages/SexualAbstinence';
import Data from './pages/Data';

function App() {
  return (
    <Router>
      <Navigation />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resilience" element={<Resilience />} />
          <Route path="/health-behavior" element={<HealthBehavior />} />
          <Route path="/data-comparison" element={<DataComparison />} />
          <Route path="/injury-prevention" element={<InjuryPrevention />} />
          <Route path="/internet-safety" element={<InternetSafety />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/personal-health" element={<PersonalHealth />} />
          <Route path="/disease-prevention" element={<PreventionAndControl />} />
          <Route path="/substance-abuse" element={<SubstanceAbuse />} />
          <Route path="/child-trafficking" element={<ChildTrafficking />} />
          <Route path="/teen-dating-violence" element={<TeenDatingViolence />} />
          <Route path="/resiliency-education" element={<ResiliencyEducation />} />
          <Route path="/sexual-abstinence" element={<SexualAbstinence />} />
          <Route path="/data" element={<Data />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;