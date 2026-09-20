import React, { useState } from 'react';
import { 
  Server, 
  ShieldCheck, 
  Bell, 
  Compass, 
  ExternalLink, 
  Database, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  Cpu, 
  GitBranch, 
  KeyRound,
  Zap,
  Globe
} from 'lucide-react';
import { MICROSERVICES, BackendService } from '../services/backendService';

const ArchitectureSpotlight = () => {
  const [pingStates, setPingStates] = useState({});
  const [isPinging, setIsPinging] = useState(false);

  const handlePingServices = async () => {
    setIsPinging(true);
    const updated = { ...pingStates };

    for (const service of MICROSERVICES) {
      updated[service.id] = { status: 'checking', message: 'Pinging endpoint...' };
      setPingStates({ ...updated });
      
      const res = await BackendService.pingMicroservice(service.url);
      updated[service.id] = res;
      setPingStates({ ...updated });
    }
    setIsPinging(false);
  };

  return (
    <section id="architecture" className="architecture-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Layers size={16} />
            <span>Featured Distributed System</span>
          </div>
          <h2 className="section-title">
            NovelForge <span className="title-accent">Microservices Architecture</span>
          </h2>
          <p className="section-subtitle">
            A social reading and serialized web-novel publishing platform engineered as a decoupled 
            multi-service architecture to master production service boundaries, API contracts, and high-read database schemas.
          </p>
        </div>

        {/* Live System Architecture Interactive Diagram */}
        <div className="architecture-canvas">
          <div className="canvas-header">
            <div className="canvas-title-group">
              <Cpu size={18} className="text-primary" />
              <span className="canvas-title">System Request Flow & Service Boundaries</span>
            </div>
            <div className="canvas-controls">
              <button 
                onClick={handlePingServices} 
                disabled={isPinging}
                className="btn-ping"
                title="Ping live Render endpoints"
              >
                <RefreshCw size={14} className={isPinging ? 'spin' : ''} />
                <span>{isPinging ? 'Pinging Services...' : 'Ping Live Services'}</span>
              </button>
            </div>
          </div>

          {/* Architecture Flow Visual */}
          <div className="topology-grid">
            
            {/* 1. Client Layer */}
            <div className="topology-card card-client">
              <div className="topology-badge">Client Layer</div>
              <div className="topology-icon"><Globe size={22} /></div>
              <h4 className="topology-name">Web Client (SPA)</h4>
              <p className="topology-desc">Reader interface, novel reader, and author studio.</p>
              <div className="topology-meta">
                <span className="tech-chip">React</span>
                <span className="tech-chip">Tailwind</span>
              </div>
              <div className="topology-link">
                <a href="https://novelforge-7aa8.onrender.com/" target="_blank" rel="noreferrer">
                  <span>Live App</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <div className="topology-arrow">→</div>

            {/* 2. Gateway Layer */}
            <div className="topology-card card-gateway">
              <div className="topology-badge">Edge / Routing</div>
              <div className="topology-icon"><Server size={22} /></div>
              <h4 className="topology-name">Spring Cloud Gateway</h4>
              <p className="topology-desc">Single entry point, request validation, CORS, and proxying.</p>
              <div className="topology-meta">
                <span className="tech-chip">Spring Cloud</span>
                <span className="tech-chip">Reverse Proxy</span>
              </div>
              <div className="topology-link">
                <a href="https://api-gateway-g43i.onrender.com" target="_blank" rel="noreferrer">
                  <span>Gateway Link</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <div className="topology-arrow">→</div>

            {/* 3. Service Registry & Discovery */}
            <div className="topology-card card-eureka">
              <div className="topology-badge">Registry</div>
              <div className="topology-icon"><Compass size={22} /></div>
              <h4 className="topology-name">Eureka Discovery</h4>
              <p className="topology-desc">Dynamic service heartbeat, registration, and load tracking.</p>
              <div className="topology-meta">
                <span className="tech-chip">Netflix Eureka</span>
                <span className="tech-chip">Heartbeat</span>
              </div>
              <div className="topology-link">
                <a href="https://eureka-service-hdxn.onrender.com" target="_blank" rel="noreferrer">
                  <span>Registry Link</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

          </div>

          {/* Microservices Cluster Row */}
          <div className="cluster-container">
            <div className="cluster-label">Downstream Core Microservices</div>
            
            <div className="services-list-grid">
              
              {/* Identity Service */}
              <div className="service-node">
                <div className="service-node-header">
                  <div className="service-icon-wrap icon-amber">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h5 className="service-name">Identity & Auth Service</h5>
                    <span className="service-role">JWT & Role-Based Access Control</span>
                  </div>
                </div>
                <p className="service-text">
                  Stateless JWT generation, bcrypt password hashing, and role permission filters (Reader / Author / Admin).
                </p>
                <div className="service-footer">
                  <span className="service-tech">Spring Security · JWT</span>
                  <div className="service-actions">
                    <a href="https://identity-service-0jgj.onrender.com" target="_blank" rel="noreferrer" className="service-btn">
                      <span>Service Endpoint</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
                {pingStates["identity-service"] && (
                  <div className={`ping-pill ${pingStates["identity-service"].status}`}>
                    {pingStates["identity-service"].status === 'online' ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                    <span>{pingStates["identity-service"].latency} - {pingStates["identity-service"].message}</span>
                  </div>
                )}
              </div>

              {/* Notification Service */}
              <div className="service-node">
                <div className="service-node-header">
                  <div className="service-icon-wrap icon-blue">
                    <Bell size={20} />
                  </div>
                  <div>
                    <h5 className="service-name">Notification Microservice</h5>
                    <span className="service-role">Alerts & Event Notifications</span>
                  </div>
                </div>
                <p className="service-text">
                  Handles reader notifications for novel updates, new chapter releases, and engagement comments.
                </p>
                <div className="service-footer">
                  <span className="service-tech">Spring Boot · REST</span>
                  <div className="service-actions">
                    <a href="https://notification-service-ng1j.onrender.com" target="_blank" rel="noreferrer" className="service-btn">
                      <span>Service Endpoint</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
                {pingStates["notification-service"] && (
                  <div className={`ping-pill ${pingStates["notification-service"].status}`}>
                    {pingStates["notification-service"].status === 'online' ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                    <span>{pingStates["notification-service"].latency} - {pingStates["notification-service"].message}</span>
                  </div>
                )}
              </div>

              {/* Database Layer */}
              <div className="service-node database-node">
                <div className="service-node-header">
                  <div className="service-icon-wrap icon-green">
                    <Database size={20} />
                  </div>
                  <div>
                    <h5 className="service-name">PostgreSQL Data Layer</h5>
                    <span className="service-role">Relational Entities & Indexing</span>
                  </div>
                </div>
                <p className="service-text">
                  Mapped schemas via Spring Data JPA with indexed foreign keys for read-heavy chapter pagination and query performance.
                </p>
                <div className="service-footer">
                  <span className="service-tech">PostgreSQL · Spring Data JPA</span>
                  <span className="status-tag">Production DB</span>
                </div>
              </div>

            </div>
          </div>

          <div className="notice-banner">
            <Zap size={15} className="text-amber" />
            <span>
              <strong>Note on Live Service Endpoints:</strong> Hosted on Render Free Tier. Services spin down after inactivity and take ~30-50s to wake up on initial request.
            </span>
          </div>
        </div>

        {/* Deep Architectural Highlights from Resume */}
        <div className="highlights-grid">
          
          <div className="highlight-card">
            <div className="highlight-icon icon-purple">
              <KeyRound size={22} />
            </div>
            <h4 className="highlight-title">Stateless Authentication & RBAC</h4>
            <p className="highlight-desc">
              Engineered stateless auth using JWT tokens with cryptographically signed claims. 
              Enforced fine-grained role-based access control (RBAC) separating Reader, Author, 
              and Admin endpoints across independent services.
            </p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon icon-blue">
              <Database size={22} />
            </div>
            <h4 className="highlight-title">Relational Modeling in PostgreSQL</h4>
            <p className="highlight-desc">
              Designed relational schemas mapping Author, Novel, Chapter, and Engagement entities. 
              Created indexed lookups on read-heavy chapter queries to guarantee low-latency 
              content delivery under high concurrent reads.
            </p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon icon-emerald">
              <Server size={22} />
            </div>
            <h4 className="highlight-title">Microservice Boundary Separation</h4>
            <p className="highlight-desc">
              Split monolithic responsibilities into discrete, independently deployable services 
              (Identity, Content, Notification) unified behind an API Gateway with service discovery 
              managed via Netflix Eureka.
            </p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon icon-amber">
              <Cpu size={22} />
            </div>
            <h4 className="highlight-title">Scalability Roadmap</h4>
            <p className="highlight-desc">
              Currently integrating Redis in-memory caching to eliminate repetitive DB queries on hot 
              novel chapters, asynchronous event queues for notifications, and containerized Docker deployments.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ArchitectureSpotlight;
