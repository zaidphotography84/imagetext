---
version: alpha
name: image2prompt
description: >-
  A dark-mode AI tool platform for converting images into detailed prompts for generative models. The brand combines
  technical precision with vibrant accent colors to make complex AI workflows feel accessible and energetic.
logo:
  src: https://image2prompt.net/og-image.png
colors:
  surface: '#0c0e0b'
  surface-dim: '#050704'
  surface-bright: '#1a1d19'
  surface-container-lowest: '#020301'
  surface-container-low: '#0f1210'
  surface-container: '#151816'
  surface-container-high: '#1f2320'
  surface-container-highest: '#2a2e2a'
  on-surface: '#e6e6e6'
  on-surface-variant: '#b8b8b8'
  inverse-surface: '#e6e6e6'
  inverse-on-surface: '#0c0e0b'
  outline: '#6c6c6c'
  outline-variant: '#4a4a4a'
  surface-tint: '#1cad14'
  primary: '#1cad14'
  on-primary: '#ffffff'
  primary-container: '#0d5c0a'
  on-primary-container: '#5cff52'
  inverse-primary: '#5cff52'
  secondary: '#a855f7'
  on-secondary: '#ffffff'
  secondary-container: '#6b2d9e'
  on-secondary-container: '#e9d5ff'
  tertiary: '#ff6b35'
  on-tertiary: '#ffffff'
  tertiary-container: '#cc4422'
  on-tertiary-container: '#ffd4c4'
  error: '#ff6b6b'
  on-error: '#ffffff'
  error-container: '#cc0000'
  on-error-container: '#ffcccc'
  primary-fixed: '#5cff52'
  primary-fixed-dim: '#1cad14'
  on-primary-fixed: '#0d5c0a'
  on-primary-fixed-variant: '#0a3d07'
  secondary-fixed: '#e9d5ff'
  secondary-fixed-dim: '#a855f7'
  on-secondary-fixed: '#6b2d9e'
  on-secondary-fixed-variant: '#4a1a6f'
  tertiary-fixed: '#ffd4c4'
  tertiary-fixed-dim: '#ff6b35'
  on-tertiary-fixed: '#cc4422'
  on-tertiary-fixed-variant: '#8b2f1f'
  background: '#0c0e0b'
  on-background: '#e6e6e6'
  surface-variant: '#3a3a3a'
typography:
  display:
    fontFamily: Inter
    fontSize: 60px
    fontWeight: '700'
    lineHeight: 68px
    letterSpacing: '-0.04em'
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: '-0.02em'
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: '-0.01em'
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0.02em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.03em
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 10px
  lg: 16px
  xl: 18px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  container-max: 1280px
elevation:
  sm: 0 1px 2px rgba(0, 0, 0, 0.06)
  md: 0 4px 12px rgba(0, 0, 0, 0.1)
  lg: 0 16px 40px rgba(0, 0, 0, 0.2)
layout:
  containerMaxWidth: 1280px
  gridColumns: 12
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.label-md}'
    rounded: '{rounded.md}'
    padding: 8px 16px
    height: 40px
    fontWeight: '500'
  button-primary-hover:
    backgroundColor: '#0d5c0a'
    boxShadow: 0 4px 12px rgba(28, 173, 20, 0.3)
  button-secondary:
    backgroundColor: transparent
    textColor: '{colors.on-surface}'
    typography: '{typography.label-md}'
    rounded: '{rounded.md}'
    padding: 8px 16px
    height: 40px
    border: 1px solid {colors.outline}
  button-secondary-hover:
    backgroundColor: '{colors.surface-container-high}'
    border: 1px solid {colors.on-surface-variant}
  button-gradient:
    background: 'linear-gradient(135deg, #a855f7 0%, #ff6b35 100%)'
    textColor: '{colors.on-primary}'
    typography: '{typography.label-md}'
    rounded: '{rounded.md}'
    padding: 8px 16px
    height: 40px
    fontWeight: '500'
  button-gradient-hover:
    background: 'linear-gradient(135deg, #9333ea 0%, #e8522a 100%)'
    boxShadow: 0 4px 12px rgba(168, 85, 247, 0.25)
  card:
    backgroundColor: '{colors.surface-container}'
    rounded: '{rounded.lg}'
    padding: '{spacing.md}'
    border: 1px solid {colors.surface-container-high}
  card-hover:
    backgroundColor: '{colors.surface-container-high}'
    boxShadow: 0 4px 12px rgba(0, 0, 0, 0.15)
  input-field:
    backgroundColor: '{colors.surface-container-low}'
    textColor: '{colors.on-surface}'
    typography: '{typography.body-md}'
    rounded: '{rounded.DEFAULT}'
    padding: '{spacing.sm}'
    border: 1px solid {colors.outline}
    height: 40px
  input-field-focus:
    borderColor: '{colors.primary}'
    boxShadow: 0 0 0 2px rgba(28, 173, 20, 0.15)
  tab-active:
    backgroundColor: '{colors.surface-container-high}'
    textColor: '{colors.primary}'
    typography: '{typography.label-md}'
    borderBottom: 2px solid {colors.primary}
    padding: 12px 16px
  tab-inactive:
    backgroundColor: transparent
    textColor: '{colors.on-surface-variant}'
    typography: '{typography.label-md}'
    padding: 12px 16px
  badge-success:
    backgroundColor: rgba(28, 173, 20, 0.15)
    textColor: '#5cff52'
    typography: '{typography.label-sm}'
    rounded: '{rounded.full}'
    padding: 4px 12px
  badge-warning:
    backgroundColor: rgba(255, 107, 53, 0.15)
    textColor: '#ff6b35'
    typography: '{typography.label-sm}'
    rounded: '{rounded.full}'
    padding: 4px 12px
  upload-zone:
    backgroundColor: '{colors.surface-container-low}'
    border: 2px dashed {colors.outline-variant}
    rounded: '{rounded.lg}'
    padding: '{spacing.lg}'
    textColor: '{colors.on-surface-variant}'
  upload-zone-hover:
    borderColor: '{colors.primary}'
    backgroundColor: rgba(28, 173, 20, 0.05)
  dropdown:
    backgroundColor: '{colors.surface-container}'
    textColor: '{colors.on-surface}'
    typography: '{typography.body-md}'
    rounded: '{rounded.DEFAULT}'
    padding: 12px 16px
    border: 1px solid {colors.outline}
    height: 40px
  dropdown-hover:
    backgroundColor: '{colors.surface-container-high}'
    borderColor: '{colors.on-surface-variant}'
---

## Overview

image2prompt is a dark-mode AI utility platform that transforms images into detailed, model-ready prompts for generative AI systems like Midjourney and Stable Diffusion. The brand serves technical creators, designers, and AI enthusiasts who demand precision and speed. The aesthetic is 'Technical Vitality'—a fusion of austere dark surfaces (rgb(12, 14, 11) background) with vibrant, high-saturation accent colors (primary green #1cad14, secondary purple #a855f7, tertiary orange #ff6b35) that signal energy, capability, and forward momentum. The UI evokes a command-line interface reimagined for the browser: minimal chrome, maximum signal, with color used sparingly but decisively to guide action and communicate status.

The brand voice is direct, confident, and jargon-aware without being gatekeeping. Tone: pragmatic, slightly playful, never condescending. Vocabulary emphasizes capability ('Convert', 'Generate', 'Analyze') and clarity ('3 uses left', 'Results will be displayed here'). Example sentence in brand voice: 'Upload your image, pick your model, and let the AI extract the perfect prompt—no prompt engineering required.'

## Colors

The color system is built on a near-black foundation (surface: #0c0e0b, rgb(12, 14, 11)) that maximizes contrast and reduces eye strain during extended use. The surface stack ranges from surface-dim (#050704) for recessed elements to surface-container-highest (#2a2e2a) for elevated cards and modals, creating a subtle but legible depth hierarchy without relying on shadows alone.

Primary (#1cad14, rgb(28, 173, 20)) is the brand's signature accent—a vivid, saturated green used exclusively for call-to-action buttons ('Sign In', 'Upload Image', 'Generate Prompt'), active states, and success indicators. It commands attention without harshness, evoking growth and activation. Secondary (#a855f7) is a rich purple deployed for secondary actions, gradient overlays, and premium feature highlights. Te

## Typography

The type system uses Inter exclusively, a geometric sans-serif optimized for screen legibility and technical contexts. Display (60px, 700 weight, -0.04em letter-spacing) anchors hero sections and major page titles. Headline-lg (40px, 700 weight) is reserved for section headings like 'What is Image to Prompt' and 'Why Choose Our Service'. Headline-md (28px, 600 weight) breaks up content into digestible chunks. Title-lg (20px, 600 weight) labels major UI sections ('Select AI Model', 'Prompt Language'). Body-lg (18px, 400 weight, 0.02em letter-spacing) is used for hero copy and prominent descriptions. Body-md (16px, 400 weight) is the default body text for paragraphs and card content. Label-md (14px, 500 weight, 0.02em letter-spacing) is applied to button text, form labels, and UI chrome. Lab

## Layout

The layout uses a 12-column grid with a max-width of 1280px, centered on the viewport. The hero section spans full width with 24px horizontal gutters (gutter token), creating breathing room on mobile and tablet. The main tool interface (upload zone + result panel) uses a two-column split at desktop (6 columns each), stacking vertically on screens below 768px. Spacing follows a semantic scale: xs (4px) for micro-interactions and icon spacing, sm (12px) for form field padding and tight component gaps, md (24px) for card padding and section margins, lg (40px) for major section separation, and xl (64px) for hero-to-content transitions. The container-max-width of 1280px prevents the layout from becoming unwieldy on ultra-wide displays. White-space is used aggressively to reduce cognitive fricti

## Elevation & Depth

Depth is conveyed through a restrained shadow system and subtle background color shifts rather than aggressive drop shadows. Level 1 (Base): the dark background (surface: #0c0e0b) with no shadow. Level 2 (Standard Card): surface-container (#151816) background with a 1px border in surface-container-high (#1f2320) and a soft shadow of 0 4px 12px rgba(0, 0, 0, 0.1). Level 3 (Elevated/Modal): surface-container-high (#1f2320) background with a 1px border in outline (#6c6c6c) and a deeper shadow of 0 16px 40px rgba(0, 0, 0, 0.2). Interactive elements (buttons, inputs) on hover receive a transient sh

## Shapes

The shape philosophy is 'Functional Softness'—rounded corners are applied consistently but conservatively to balance approachability with technical precision. Buttons use rounded.md (10px) for a friendly but professional appearance. Cards and containers use rounded.lg (16px) to create visual separation without appearing overly playful. Input fields and dropdowns use rounded.DEFAULT (8px) for a compact, utilitarian feel. The upload zone uses rounded.lg (16px) to signal it as a primary interaction target. Badges and pills use rounded.full (9999px) for maximum friendliness. This graduated approac

## Components

### Action Elements
Buttons are the primary interaction mechanism. The button-primary component uses background: {colors.primary} (#1cad14), textColor: {colors.on-primary} (white), typography: {typography.label-md}, rounded: {rounded.md} (10px), padding: 8px 16px, and height: 40px. On hover, the background shifts to #0d5c0a (a darker green) with a box-shadow: 0 4px 12px rgba(28, 173, 20, 0.3) to lift the button and signal interactivity. The button-gradient variant uses a linear-gradient(135deg, #a855f7 0%, #ff6b35 100%) background for secondary CTAs like 'Generate Prompt', with a hover state that darkens both gradient stops and adds the same lift shadow. Button-secondary uses a transparent background with a 1px border in {colors.outline}, white text, and a hover state that fills the backgr

## Do's and Don'ts

**Do**
- Do use primary green (#1cad14) exclusively for primary CTAs and success states—it's the brand's most recognizable signal.
- Do maintain at least 24px of padding inside cards and 40px between major sections to preserve the 'technical clarity' aesthetic.
- Do apply text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3) to any text overlaid on gradients or busy backgrounds.
- Do use the full surface stack (surface-dim through surface-container-highest) to create subtle depth without relying on heavy shadows.
- Do set all interactive elements to height: 40px minimum to meet touch-target accessibility standards.
- Do use Inter exclusively for typography—no system fonts or fallbacks that deviate from the technical aesthetic.

**Don't**
- Don't use primary green for anything other than primary actions, success states, and focus rings—overuse dilutes its signal strength.
- Don't apply rounded-full (9999px) to buttons or cards; reserve it for badges and pills only.
- Don't use shadows heavier than 0 16px 40px rgba(0, 0, 0, 0.2) on any element—the dark background already provides depth.
- Don't mix the secondary purple (#a855f7) and tertiary orange (#ff6b35) in the same component unless using them as a gradient.
- Don't reduce padding below 12px (sm token) inside form fields or below 24px (md token) inside cards—this breaks the breathing-room principle.
- Don't apply text-shadow to body text on solid dark backgrounds; reserve it only for text over gradients or images.
