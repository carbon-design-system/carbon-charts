/*
Copyright IBM Corp. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { describe, expect, it, vi } from 'vitest'
import { options } from '@/configuration'
import { TreemapChartModel } from './treemap'

const getRows = (data: any) => {
	const model = new TreemapChartModel({ events: { dispatchEvent: vi.fn() } })
	model.setOptions(options.treemapChart)
	model.setData(data)

	return model.getTabularDataArray()
}

describe('treemap tabular data', () => {
	it('lists top-level items with the value 0', () => {
		expect(
			getRows([
				{ name: 'Zero', value: 0 },
				{ name: 'One', value: 5 }
			])
		).toEqual([
			['Child', 'Group', 'Value'],
			['–', 'Zero', '0'],
			['–', 'One', '5']
		])
	})

	it('leaves out top-level items without a value', () => {
		expect(getRows([{ name: 'Empty' }, { name: 'Null', value: null }])).toEqual([
			['Child', 'Group', 'Value']
		])
	})
})
