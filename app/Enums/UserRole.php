<?php

namespace App\Enums;

enum UserRole: string
{
    case Speaker = 'speaker';
    case Reviewer = 'reviewer';
    case Administrator = 'administrator';
}
