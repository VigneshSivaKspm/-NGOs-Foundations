import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { EVENTS } from '../data/events';
import { AccessibleModal } from '../components/AccessibleModal';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { EventCard } from '../components/EventCard';
import { SectionHeading } from '../components/SectionHeading';

export function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="section-pad bg-[#F7F3E8] border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="events-heading"
            eyebrow="Events and Awareness Initiatives"
            title="Bringing People Together for a Shared Purpose."
            description="Illustrative community event formats showing how a nonprofit organisation can communicate schedules, purpose and activity overviews."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.events}
            variant="warm"
            className="shrink-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENTS.map((event, idx) => (
            <EventCard
              key={event.id}
              event={event}
              index={idx}
              onViewConcept={setSelectedEvent}
            />
          ))}
        </div>
      </div>

      <AccessibleModal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        eyebrow={selectedEvent ? `${selectedEvent.category} • ${selectedEvent.duration}` : ''}
        title={selectedEvent?.title || ''}
      >
        {selectedEvent && (
          <div className="space-y-4">
            <DemoNotice text={BRAND_CONFIG.demonstrationNotices.events} variant="warm" />
            <div className="overflow-hidden rounded-[14px] border border-[#D8DED2] h-52 sm:h-60">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <p className="flex items-center gap-2 text-[13.5px] font-semibold text-[#125652]">
                <CalendarDays className="w-4 h-4" aria-hidden="true" />
                <span>Illustrative Duration: {selectedEvent.duration} (Unscheduled)</span>
              </p>
              <p className="type-body text-[#26332D]">{selectedEvent.purpose}</p>
              <p className="text-[14.5px] text-[#606B63] leading-relaxed">
                <strong>Example Activity Overview:</strong> {selectedEvent.overview}
              </p>
            </div>
            <p className="text-[13px] text-[#606B63] border-t border-[#D8DED2] pt-3">
              No ticketing, calendar booking or live event registration is available on this demonstration website.
            </p>
            <div className="flex justify-end">
              <Button onClick={() => setSelectedEvent(null)} variant="primary" showArrow={false}>
                Close Event Concept
              </Button>
            </div>
          </div>
        )}
      </AccessibleModal>
    </section>
  );
}
