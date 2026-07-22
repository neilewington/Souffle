import Nav from './components/Nav'
import Hero from './components/Hero'
import FeatureSection from './components/FeatureSection'
import { AccessVisual, SpendVisual, PolicyVisual, VendorVisual, UsageVisual } from './components/visuals'
import Stages from './components/Stages'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <Hero />

      <FeatureSection
        index="01"
        eyebrow="Access infrastructure"
        title="Space your team can book in seconds"
        bullets={[
          'Workspace in 90+ cities, ready instantly',
          'Employees book in under a minute, not days',
          'No admin overhead on your end',
        ]}
        stats={[
          { value: '600+', label: 'Workspaces' },
          { value: '90+', label: 'Cities' },
        ]}
        cta="Explore access infrastructure"
        visual={<AccessVisual />}
      />

      <FeatureSection
        index="02"
        eyebrow="Spend governance"
        title="Budgets that hold themselves"
        bullets={[
          'Set a budget once, enforced everywhere',
          'Finance sees spend in real time, without asking',
          'Overages are blocked before they happen',
        ]}
        stats={[
          { value: '28%', label: 'Avg. spend reduction' },
          { value: 'Zero', label: 'Manual approvals' },
        ]}
        cta="Explore spend governance"
        visual={<SpendVisual />}
        reversed
      />

      <FeatureSection
        index="03"
        eyebrow="Policy controls"
        title="One policy, every city"
        bullets={[
          'A single framework across teams, roles, and regions',
          'Compliance holds steady as headcount grows',
          'Nothing to enforce by hand',
        ]}
        stats={[
          { value: '98%', label: 'Compliance rate' },
          { value: '0', label: 'Manual reviews' },
        ]}
        cta="Explore policy controls"
        visual={<PolicyVisual />}
      />

      <FeatureSection
        index="04"
        eyebrow="Vendor consolidation"
        title="One invoice, every city"
        bullets={[
          'One invoice replaces a stack of local vendor contracts',
          'No more juggling relationships market by market',
          'Every workspace relationship governed centrally',
        ]}
        stats={[
          { value: '1', label: 'Contract' },
          { value: '90+', label: 'Cities covered' },
        ]}
        cta="Explore vendor consolidation"
        visual={<VendorVisual />}
        reversed
      />

      <FeatureSection
        index="05"
        eyebrow="Usage intelligence"
        title="See where your team actually works"
        bullets={[
          'Real-time visibility into where people book space',
          'High-demand locations surface automatically',
          'Make real-estate decisions backed by actual usage',
        ]}
        stats={[
          { value: '77%', label: 'Avg. utilization' },
          { value: '2', label: 'Locations flagged' },
        ]}
        cta="Explore usage intelligence"
        visual={<UsageVisual />}
      />

      <Stages />
      <FinalCta />
      <Footer />
    </div>
  )
}

export default App
