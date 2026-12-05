import { useEffect, useState } from 'react'
import { Save, ToggleLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '../components/ui/PageHeader.jsx'
import Toggle from '../components/ui/Toggle.jsx'
import { Skeleton } from '../components/ui/LoadingScreen.jsx'
import {
  getSiteSettings,
  saveSiteSettings,
  defaultSiteSettings,
} from '../firebase/services.js'

const FEATURES = [
  {
    key: 'showAnnouncement',
    label: 'Top announcement bar',
    description: 'Slim message bar at the very top of every page.',
  },
  {
    key: 'showLogoCloud',
    label: 'Client logo cloud',
    description: 'Row of partner logos shown on the homepage.',
  },
  {
    key: 'showTestimonials',
    label: 'Testimonials section',
    description: 'Show or hide the testimonials block site-wide.',
  },
  {
    key: 'showPayForPerformance',
    label: 'Pay for Performance page',
    description: 'Toggles the /pay-for-performance page and navigation entry.',
  },
  {
    key: 'showCaseStudies',
    label: 'Case studies',
    description: 'Toggles the /case-studies route and homepage section.',
  },
  {
    key: 'showResources',
    label: 'Resources / blog',
    description: 'Toggles the /resources route and navigation entry.',
  },
  {
    key: 'showStats',
    label: 'Headline stats',
    description: 'The 95% / 20x / 750+ numbers on the homepage.',
  },
  // {
  //   key: 'showLiveChat',
  //   label: 'Live chat widget',
  //   description: 'Reserved for a third-party live chat embed.',
  // },
  {
    key: 'enableContactForm',
    label: 'Contact form submissions',
    description: 'When off, the contact page shows email/phone only.',
  },
]

export default function Settings() {
  const [values, setValues] = useState(defaultSiteSettings)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const data = await getSiteSettings()
      setValues({
        ...defaultSiteSettings,
        ...data,
        features: { ...defaultSiteSettings.features, ...(data.features || {}) },
      })
    } catch (err) {
      console.error(err)
      toast.error('Could not load settings')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function toggleFeature(key) {
    setValues((v) => ({
      ...v,
      features: { ...v.features, [key]: !v.features[key] },
    }))
  }

  async function save() {
    setSaving(true)
    try {
      await saveSiteSettings({
        features: values.features,
      })
      toast.success('Settings saved')
    } catch (err) {
      console.error(err)
      toast.error('Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Settings" />
        <div className="card space-y-3 p-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Feature toggles for the public website."
        action={
          <button onClick={save} disabled={saving} className="btn-primary">
            <Save size={16} />
            {saving ? 'Saving…' : 'Save settings'}
          </button>
        }
      />

      <section className="card p-6">
        <div className="mb-5 flex items-center gap-2">
          <ToggleLeft size={16} className="text-accent-700" />
          <h2 className="font-medium text-ink-900">Features</h2>
        </div>
        <p className="mb-5 text-sm text-ink-600">
          Switch sections of the public site on or off without touching code.
        </p>
        <div className="divide-y divide-line">
          {FEATURES.map((f) => (
            <div key={f.key} className="py-4 first:pt-0 last:pb-0">
              <Toggle
                label={f.label}
                description={f.description}
                checked={!!values.features[f.key]}
                onChange={() => toggleFeature(f.key)}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="card border-dashed bg-canvas-50/50 p-5 text-sm text-ink-600">
        <p>
          <strong className="text-ink-900">Tip:</strong> changes here take effect on
          the public site within a few seconds of saving visitors see them on their
          next page navigation.
        </p>
      </div>
    </div>
  )
}
