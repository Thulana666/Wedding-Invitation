# Photographs

These are Dilki & Supun's pre-shoot photographs, exported from the photographer's files. Each file keeps the original's name (`RAV05471.jpg` is the photographer's `RAV05471`), so any photo can be traced back to its full-resolution original.

**To swap a photo, use a new file name and update the path in `src/config/wedding.js`.** Overwriting a file under the same name can leave the old picture showing for a while, because optimised images are cached by name.

## Where each photo is used

Paths are set under `images` in `src/config/wedding.js`.

| Used for | File | Shape and framing |
| --- | --- | --- |
| Opening photograph on landscape screens (laptops, tablets turned sideways) | `hero/RAV05471.jpg` | Landscape, about 2400 px wide. The names cover the middle, so it is cropped to put the couple in the left third |
| Opening photograph on upright phones and tablets | `hero/RAV04801.jpg` | Portrait, about 2000 px wide. The names sit over the top half, so the couple's faces are in the lower half |
| Bride portrait (arched frame) | `story/RAV05390.jpg` | Cropped to exactly 4:5.2, cut at the knee |
| Groom portrait (arched frame) | `story/RAV05263.jpg` | Cropped to exactly 4:5.2, cut at the knee |
| Full-width "Together" photograph | `story/RAV05033.jpg` | Landscape with the couple in the centre, which survives the narrow crop on phones |
| Photo beside the formal invitation | `story/RAV05129.jpg` | Portrait, shown at 3:4 |
| Faint backdrop behind the RSVP form | `gallery/RAV05231.jpg` | Landscape |
| Gallery | `gallery/*.jpg` | See layouts below |

Photos are cropped to fit automatically (`object-fit: cover`) and served as optimised AVIF/WebP, so export high-quality JPGs at 2000–2400 px on the long side (under ~1 MB each). Remove location and camera metadata when exporting.

## Adding, removing or captioning gallery photos

Edit the `gallery` list in `src/config/wedding.js`:

```js
{ src: '/images/gallery/RAV05500.jpg', layout: 'tall', caption: 'Your caption here', alt: 'Describe the photo, e.g. Dilki and Supun smiling together' },
```

`layout` is one of `feature` (full width), `tall`, `square` or `wide`. `feature` and `wide` need landscape photos; `tall` and `square` suit portrait ones. The grid is built from groups of **tall, square, square, wide**, with `feature` images between groups. A trio of **tall, tall, tall** may come just before a group. Keep that rhythm to avoid gaps.

If the crop in the grid cuts off a face, add `position` (a CSS `object-position`, such as `'center 30%'` to show more of the top, or `'70% center'` to show more of the right). The full photo always shows when a guest opens it. Always write a short `alt` description for screen readers.
