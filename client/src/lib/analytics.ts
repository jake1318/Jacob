export interface PageView {
  path: string;
  timestamp: number;
  referrer: string;
}

export interface SectionView {
  section: string;
  timestamp: number;
  duration: number;
}

class Analytics {
  private pageViews: PageView[] = [];
  private sectionViews: SectionView[] = [];
  private sectionStartTimes: Map<string, number> = new Map();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('analytics_data');
      if (stored) {
        const data = JSON.parse(stored);
        this.pageViews = data.pageViews || [];
        this.sectionViews = data.sectionViews || [];
      }
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('analytics_data', JSON.stringify({
        pageViews: this.pageViews,
        sectionViews: this.sectionViews,
      }));
    } catch (error) {
      console.error('Failed to save analytics:', error);
    }
  }

  trackPageView() {
    const pageView: PageView = {
      path: window.location.pathname,
      timestamp: Date.now(),
      referrer: document.referrer,
    };
    this.pageViews.push(pageView);
    this.saveToStorage();
    
    if (window.location.hostname !== 'localhost') {
      fetch('/api/analytics/pageview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pageView),
      }).catch(() => {});
    }
  }

  trackSectionView(section: string) {
    this.sectionStartTimes.set(section, Date.now());
  }

  trackSectionExit(section: string) {
    const startTime = this.sectionStartTimes.get(section);
    if (startTime) {
      const duration = Date.now() - startTime;
      const sectionView: SectionView = {
        section,
        timestamp: startTime,
        duration,
      };
      this.sectionViews.push(sectionView);
      this.sectionStartTimes.delete(section);
      this.saveToStorage();
      
      if (window.location.hostname !== 'localhost') {
        fetch('/api/analytics/section', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sectionView),
        }).catch(() => {});
      }
    }
  }

  getStats() {
    return {
      totalPageViews: this.pageViews.length,
      totalSectionViews: this.sectionViews.length,
      pageViews: this.pageViews,
      sectionViews: this.sectionViews,
    };
  }
}

export const analytics = new Analytics();
