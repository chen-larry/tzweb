const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    await page.goto('http://localhost:4326/math', { waitUntil: 'networkidle' });
    
    // Wait for content to render
    await page.waitForTimeout(1000);
    
    // Get page content
    const html = await page.content();
    
    // Check for hero section
    if (html.includes('痛点突破')) {
      console.log('✅ Hero variant buttons (中文) found');
    } else {
      console.log('❌ Hero variant buttons NOT found');
    }
    
    // Check for services section
    if (html.includes('生态系统') && html.includes('痛点粉碎')) {
      console.log('✅ Services variant buttons (中文) found');
    } else {
      console.log('❌ Services variant buttons NOT found');
    }
    
    // Check for knowledge system
    if (html.includes('幼儿园') && html.includes('知识')) {
      console.log('✅ Knowledge system found');
    } else {
      console.log('❌ Knowledge system NOT found');
    }
    
    // Check for how-it-works section
    if (html.includes('沉浸式旅程') && html.includes('闭环法')) {
      console.log('✅ HowWorks variant buttons found');
    } else {
      console.log('❌ HowWorks variant buttons NOT found');
    }
    
    // Check for philosophy section
    if (html.includes('宣言式') && html.includes('学术基石')) {
      console.log('✅ Philosophy variant buttons found');
    } else {
      console.log('❌ Philosophy variant buttons NOT found');
    }
    
    console.log('\n✅ Page loaded and rendered successfully');
    
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
