<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\PermissionRegistrar;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $guard = 'web';

        $permissions = [
            'view dashboard',
            'manage products',
            'manage inventory',
            'create sales',
            'void sales',
            'view reports',
            'manage users',
            'manage roles',
        ];

        foreach ($permissions as $permission) {
            Permission::findOrCreate($permission, $guard);
        }

        $owner = Role::findOrCreate('owner', $guard);
        $owner->syncPermissions($permissions);

        Role::findOrCreate('admin', $guard)->syncPermissions([
            'view dashboard',
            'manage products',
            'manage inventory',
            'create sales',
            'void sales',
            'view reports',
            'manage users',
        ]);

        Role::findOrCreate('cashier', $guard)->syncPermissions([
            'view dashboard',
            'create sales',
        ]);

        Role::findOrCreate('inventory', $guard)->syncPermissions([
            'view dashboard',
            'manage inventory',
            'manage products',
        ]);

        $user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $user->assignRole($owner);

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
}
