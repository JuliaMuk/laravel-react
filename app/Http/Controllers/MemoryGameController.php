<?php

namespace App\Http\Controllers;

use App\Models\Card;
use Illuminate\Http\Request;

class MemoryGameController extends Controller
{
    public function index()
    {
        $cards = Card::all();
        $newCards = [...$cards, ...$cards];    
        return json_encode([
            'cards'=>$newCards 
        ]);
    }
}
