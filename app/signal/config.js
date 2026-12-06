/*
 * Two switches for the /signal page. Change one word here to try another
 * arrangement; the page reads these and nothing else needs editing.
 *
 * HIERARCHY: the order of the story.
 *   'RESULT_FIRST'        result in the hero, proof beside each claim (default, built)
 *   'STORY_FIRST'         personas before the idea, results after the journey (built)
 *   'BEFORE_AFTER_FIRST'  the hero is the existing sign against the proposed one
 *                         (not built yet: behaves like RESULT_FIRST)
 *
 * LAYOUT: how the sections sit on the page.
 *   'EDITORIAL_GRID'      12 columns, images break out to 8, 10 or 12 (default, built)
 *   'SPLIT_STICKY'        label pinned on the left, images scroll on the right
 *   'HORIZONTAL_CHAPTERS' chapters 1 to 3 scroll sideways while pinned
 *                         (neither is built yet: the page always uses EDITORIAL_GRID)
 */
export const HIERARCHY = 'RESULT_FIRST'
export const LAYOUT = 'EDITORIAL_GRID'
