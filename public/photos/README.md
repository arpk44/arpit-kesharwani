# Drop your photos here

Whenever you're ready to replace the editorial placeholders on the site, drop your image files into this folder using the filenames below (or update `src/data/photos.ts` to match your filenames):

| Slot | Filename | Recommended aspect ratio | Suggested photo |
| --- | --- | --- | --- |
| Portrait / Campus | `portrait.jpg` | `4:5` (vertical) | Headshot or candid photo on GT campus |
| Running | `running.jpg` | `4:3` (landscape) | Race, trail, or morning run around Atlanta |
| Hardware Bench | `hardware.jpg` | `4:3` (landscape) | ESP32/uLCD breadboard, FPGA, or DiscoBerry build |
| HackGT / Building | `hackathon.jpg` | `4:3` (landscape) | HackGT 13 team or demo moment |
| Policy / Capitol | `policy.jpg` | `4:3` (landscape) | Maryland State House / Chamber internship / SGA |
| Travel & Music | `travel.jpg` | `4:5` (vertical) | Favorite trip, concert, or candid with friends |

Once a file exists with that filename in `public/photos/`, edit `src/data/photos.ts` and set `src: '/photos/<filename>'` (or uncomment the ready line). The site automatically displays the real image with zero layout changes.
