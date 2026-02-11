<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AddOrderItemRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'food_id' => ['required', 'integer', 'exists:foods,id'],
            'qty' => ['required', 'integer', 'min:1', 'max:99'],
        ];
    }

    public function messages(): array
    {
        return [
            'food_id.required' => 'Menu wajib dipilih.',
            'food_id.exists' => 'Menu tidak ditemukan.',
            'qty.required' => 'Qty wajib diisi.',
            'qty.min' => 'Qty minimal 1.',
            'qty.max' => 'Qty maksimal 99.',
        ];
    }
}
