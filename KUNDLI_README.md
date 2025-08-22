# Kundli Matching Feature

## Overview
The Kundli matching feature is a comprehensive astrological compatibility analysis tool that integrates with the Prokerala API to provide detailed relationship compatibility insights based on Vedic astrology principles.

## Features
- **Birth Details Collection**: Comprehensive form for collecting birth information for both individuals
- **Multiple Compatibility Systems**: Support for various astrological compatibility methods
- **Detailed Analysis**: Provides scores for 8 key compatibility factors
- **Professional UI**: Modern, responsive design that matches the MitaliEvents brand
- **API Integration**: Ready for integration with Prokerala's Kundli matching API

## Files Created
1. `kundli-matching.html` - Main page with the form and results display
2. `css/kundli.css` - Styling specific to the Kundli matching page
3. `js/kundli.js` - JavaScript functionality for form handling and API integration

## API Integration

### Current Implementation
The current implementation includes a simulated API response for demonstration purposes. To integrate with the actual Prokerala API, you'll need to:

1. **Set up a backend server** to handle the API calls (due to CORS restrictions)
2. **Modify the `callKundliMatchingAPI` function** in `js/kundli.js`

### API Endpoint
```
POST https://www.prokerala.com/astrology/kundali-matching/
```

### Required Parameters
Based on the provided curl command, the API expects:

#### Girl's Details (Kanya)
- `gname` - Full name
- `glocation` - Birth place
- `gyear` - Birth year
- `gmonth` - Birth month (1-12)
- `gday` - Birth day (1-31)
- `ghour` - Birth hour (1-12)
- `gmin` - Birth minute (0-59)
- `gapm` - AM/PM (am/pm)
- `ggender` - Gender (female/male)

#### Boy's Details (Vara)
- `bname` - Full name
- `blocation` - Birth place
- `byear` - Birth year
- `bmonth` - Birth month (1-12)
- `bday` - Birth day (1-31)
- `bhour` - Birth hour (1-12)
- `bmin` - Birth minute (0-59)
- `bapm` - AM/PM (am/pm)
- `bgender` - Gender (male/female)

#### Additional Parameters
- `compatibility_system` - Type of compatibility analysis (Guna Milan, Mangal Dosha, etc.)
- `p` - Page parameter (set to 1)

### Backend Integration Example (Node.js/Express)

```javascript
const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/api/kundli-matching', async (req, res) => {
  try {
    const response = await axios.post('https://www.prokerala.com/astrology/kundali-matching/', 
      req.body,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8',
          'Origin': 'https://www.prokerala.com',
          'Referer': 'https://www.prokerala.com/astrology/kundali-matching/'
        }
      }
    );
    
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch kundli matching data' });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

### Frontend Integration
Update the `callKundliMatchingAPI` function in `js/kundli.js`:

```javascript
async function callKundliMatchingAPI(formData) {
  try {
    const response = await fetch('/api/kundli-matching', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    if (!response.ok) {
      throw new Error('API request failed');
    }
    
    return await response.json();
  } catch (error) {
    throw new Error('Failed to connect to the server');
  }
}
```

## Compatibility Systems Supported
1. **Guna Milan** - Most comprehensive compatibility system
2. **Mangal Dosha** - Mars-related compatibility analysis
3. **Nadi Dosha** - Nadi (pulse) compatibility
4. **Bhakoot Dosha** - Bhakoot compatibility analysis

## Scoring System
The compatibility is scored out of 36 points based on 8 factors:
- Varna (Caste) - 1 point
- Vasya (Control) - 2 points
- Tara (Star) - 3 points
- Yoni (Sexual) - 4 points
- Graha Maitri (Planetary Friendship) - 5 points
- Gana (Temperament) - 6 points
- Bhakoot (Relationship) - 7 points
- Nadi (Health) - 8 points

## Usage Instructions
1. Navigate to the Kundli Matching page
2. Fill in the birth details for both individuals
3. Select the compatibility system
4. Submit the form
5. View the detailed compatibility analysis
6. Review recommendations and summary

## Responsive Design
The page is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## Security Considerations
- Never expose API keys in frontend code
- Implement rate limiting on the backend
- Validate all input data
- Use HTTPS for production deployments
- Consider implementing user authentication for API access

## Future Enhancements
- Save compatibility reports for registered users
- Export results to PDF
- Email compatibility reports
- Integration with other astrological services
- Multi-language support
- Advanced compatibility algorithms

## Support
For technical support or questions about the Kundli matching feature, please contact the development team.
