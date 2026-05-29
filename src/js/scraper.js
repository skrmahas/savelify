// Beautiful simulated discount scraper crawler for Lithuanian supermarkets
export const scraperSim = {
    isScraping: false,
    
    // Simulates dynamic background headless scraper logs for Maxim, Iki, Rimi, Lidl, Norfa
    async runScraper(logFn, onComplete) {
        if (this.isScraping) return;
        this.isScraping = true;
        
        const delay = (ms) => new Promise(res => setTimeout(res, ms));
        
        const logs = [
            { text: "[SYSTEM] Initiating weekly discount extraction sequence...", delay: 200, type: "system" },
            { text: "[LAUNCH] Spawning headless Chromium instance (sandboxed: true)...", delay: 500, type: "info" },
            { text: "[LAUNCH] User-Agent set to Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36", delay: 400, type: "info" },
            
            // MAXIMA SCRAPING
            { text: "[MAXIMA] Crawling target URL: https://www.maxima.lt/akcijos...", delay: 800, type: "info" },
            { text: "[MAXIMA] Cloudflare Turnstile challenge detected. Initializing solver...", delay: 600, type: "system" },
            { text: "[MAXIMA] Token acquired. Navigating to promotions container...", delay: 500, type: "info" },
            { text: "[MAXIMA] Extracting DOM selectors (grid-item, discount-badge)...", delay: 700, type: "info" },
            { text: "[MAXIMA] SUCCESS: Scraped 12 active dairy and beverage discount items.", delay: 400, type: "success" },
            
            // IKI SCRAPING
            { text: "[IKI] Navigating to target: https://iki.lt/leidiniai-akcijos...", delay: 900, type: "info" },
            { text: "[IKI] Parsing JSON hydration state from __NEXT_DATA__ block...", delay: 400, type: "info" },
            { text: "[IKI] Extracted 8 active bakery and meat discount items.", delay: 500, type: "success" },
            
            // RIMI SCRAPING
            { text: "[RIMI] Loading API endpoint: https://www.rimi.lt/api/promotions...", delay: 700, type: "info" },
            { text: "[RIMI] Fetching categories: fruits-vegetables, pantry...", delay: 400, type: "info" },
            { text: "[RIMI] SUCCESS: Loaded 14 active catalog records.", delay: 400, type: "success" },
            
            // LIDL SCRAPING
            { text: "[LIDL] Navigating to: https://www.lidl.lt/akcijos...", delay: 800, type: "info" },
            { text: "[LIDL] Parsing CSS selectors for weekly discount models...", delay: 500, type: "info" },
            { text: "[LIDL] SUCCESS: Found 9 active super-weekend specials.", delay: 300, type: "success" },
            
            // NORFA SCRAPING
            { text: "[NORFA] Connecting to server: https://www.norfa.lt/akcijos...", delay: 800, type: "info" },
            { text: "[NORFA] Parsing legacy XML catalog table structure...", delay: 500, type: "info" },
            { text: "[NORFA] SUCCESS: Extracted 7 meat & pantry active deals.", delay: 400, type: "success" },
            
            // ŠILAS SCRAPING
            { text: "[ŠILAS] Fetching JSON promotions: https://www.silas.lt/akcijos...", delay: 700, type: "info" },
            { text: "[ŠILAS] Accessing active Kaunas & regional catalogs...", delay: 400, type: "info" },
            { text: "[ŠILAS] SUCCESS: Extracted 11 dairy & bakery discount items.", delay: 300, type: "success" },
            
            // AGGREGATION
            { text: "[SYSTEM] Scraping run complete. Executing database merging and sanitization...", delay: 600, type: "system" },
            { text: "[SYSTEM] Database updated. Merged 61 discount objects across 15 standard products.", delay: 400, type: "system" },
            { text: "[SUCCESS] Savelify data store is fully synchronized! Ready for basket routing.", delay: 200, type: "success" }
        ];

        for (const log of logs) {
            logFn(log.text, log.type);
            await delay(log.delay);
        }

        this.isScraping = false;
        if (onComplete) {
            // Generate a random high count for discounts
            const totalDiscountsCount = 25 + Math.floor(Math.random() * 15);
            onComplete(totalDiscountsCount);
        }
    }
};
