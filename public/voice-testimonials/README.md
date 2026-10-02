# Voice Testimonials

Place your 4 voice testimonial MP3 files in this directory with the following names:

- `voice1.mp3`
- `voice2.mp3`
- `voice3.mp3`
- `voice4.mp3`

## File Requirements

- **Format**: MP3
- **Recommended quality**: 128kbps or higher
- **Max duration**: ~60 seconds each (recommended for user experience)

## Current Configuration

The voice notes are configured in `src/app/components/testimonials/testimonials.ts`:

```typescript
voiceNotes: VoiceNote[] = [
  {
    id: 'voice-1',
    clientName: 'عميل رقم 1',
    subtitle: 'شركات متوسطة',
    audioUrl: '/voice-testimonials/voice1.mp3',
    duration: 35 // seconds
  },
  // ... more voice notes
]
```

## How to Update

1. Add your MP3 files to this directory
2. Update the `duration` property in the TypeScript file to match your audio file durations
3. Optionally update `clientName` and `subtitle` for each voice note

## Testing

After adding your files, run:
```bash
npm start
```

Navigate to the testimonials section and test the play/pause functionality.
