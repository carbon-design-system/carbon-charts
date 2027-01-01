/*
Copyright kami-io All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { select } from 'd3'
import { afterEach, expect, it, vi } from 'vitest'
import { ChartModel } from '@/model/model'
import { DOMUtils } from '@/services/essentials/dom-utils'
import { Title } from './title'

afterEach(() => {
	vi.restoreAllMocks()
})

it.each([
	[0, 'A😀BCD'],
	[5, '...'],
	[15, '...'],
	[45, 'A...'],
	[46, 'A...'],
	[55, 'A😀...'],
	[70, 'A😀BCD']
] as const)('truncates the meter label at %i px', (width, expected) => {
	const model = new ChartModel({})
	model.set({ holder: document.createElement('div') }, { skipUpdate: true })
	const title = new Title(model, { domUtils: new DOMUtils(model, {}) })
	const namespace = 'http://www.w3.org/2000/svg'
	const text = document.createElementNS(namespace, 'text')
	const dots = document.createElementNS(namespace, 'tspan')
	text.textContent = 'A😀BCD'

	// jsdom has no SVG layout. Both UTF-16 offsets of the emoji measure the same glyph.
	text.getComputedTextLength = () => 60
	text.getSubStringLength = (_, count) => [0, 10, 30, 30, 40, 50, 60, 65, 70, 75][count]
	dots.getComputedTextLength = () => 15
	vi.spyOn(document, 'createElementNS').mockReturnValueOnce(dots)

	title.truncateTitle(select(text), width)
	expect(text.textContent).toBe(expected)
})
