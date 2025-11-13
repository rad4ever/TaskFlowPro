import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { hashPassword } from '../utils/password.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to database file
const dbPath = path.join(__dirname, '../../', 'dev.db');
console.log(`📁 Database path: ${dbPath}`);

// Create connection
const db = new Database(dbPath);

console.log('🌱 Seeding database...\n');

async function seed() {
  try {
    // Create a demo company
    const companyStmt = db.prepare(`
      INSERT INTO companies (name, slug, domain, is_active)
      VALUES (?, ?, ?, ?)
    `);
    const companyResult = companyStmt.run('شركة التقنية المتقدمة', 'advanced-tech', 'advanced-tech.com', 1);
    const companyId = companyResult.lastInsertRowid;
    console.log(`✅ Created company with ID: ${companyId}`);

    // Create divisions
    const divisionStmt = db.prepare(`
      INSERT INTO divisions (company_id, name, description, is_active)
      VALUES (?, ?, ?, ?)
    `);
    const itDivisionResult = divisionStmt.run(companyId, 'قسم تقنية المعلومات', 'قسم تقنية المعلومات والدعم التقني', 1);
    const itDivisionId = itDivisionResult.lastInsertRowid;
    console.log(`✅ Created IT division with ID: ${itDivisionId}`);

    const hrDivisionResult = divisionStmt.run(companyId, 'قسم الموارد البشرية', 'قسم إدارة الموارد البشرية', 1);
    const hrDivisionId = hrDivisionResult.lastInsertRowid;
    console.log(`✅ Created HR division with ID: ${hrDivisionId}`);

    // Create teams
    const teamStmt = db.prepare(`
      INSERT INTO teams (division_id, name, specialization, is_active)
      VALUES (?, ?, ?, ?)
    `);
    const networkTeamResult = teamStmt.run(itDivisionId, 'فريق الشبكات', 'Network', 1);
    const networkTeamId = networkTeamResult.lastInsertRowid;
    console.log(`✅ Created network team with ID: ${networkTeamId}`);

    const securityTeamResult = teamStmt.run(itDivisionId, 'فريق الأمن السيبراني', 'Security', 1);
    const securityTeamId = securityTeamResult.lastInsertRowid;
    console.log(`✅ Created security team with ID: ${securityTeamId}`);

    // Create demo users with hashed passwords
    const password = await hashPassword('password123');
    
    const userStmt = db.prepare(`
      INSERT INTO users (
        company_id, division_id, team_id, email, password_hash,
        first_name, last_name, job_title, is_active, email_verified_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `);

    // Admin user
    const adminResult = userStmt.run(
      companyId, itDivisionId, networkTeamId,
      'admin@advanced-tech.com', password,
      'أحمد', 'السعيد', 'مدير تقنية المعلومات', 1
    );
    const adminId = adminResult.lastInsertRowid;
    console.log(`✅ Created admin user with ID: ${adminId}`);

    // Regular users
    const user2Result = userStmt.run(
      companyId, itDivisionId, networkTeamId,
      'mohammed@advanced-tech.com', password,
      'محمد', 'العلي', 'مهندس شبكات', 1
    );
    console.log(`✅ Created user with ID: ${user2Result.lastInsertRowid}`);

    const user3Result = userStmt.run(
      companyId, itDivisionId, securityTeamId,
      'sara@advanced-tech.com', password,
      'سارة', 'الأحمد', 'مهندسة أمن سيبراني', 1
    );
    console.log(`✅ Created user with ID: ${user3Result.lastInsertRowid}`);

    const user4Result = userStmt.run(
      companyId, hrDivisionId, null,
      'fatima@advanced-tech.com', password,
      'فاطمة', 'الحسن', 'مدير موارد بشرية', 1
    );
    console.log(`✅ Created user with ID: ${user4Result.lastInsertRowid}`);

    // Create permissions
    const permissionStmt = db.prepare(`
      INSERT INTO permissions (name, category, description)
      VALUES (?, ?, ?)
    `);

    const permissions = [
      { name: 'requests.create', category: 'requests', description: 'Create new requests' },
      { name: 'requests.read', category: 'requests', description: 'View requests' },
      { name: 'requests.update', category: 'requests', description: 'Update requests' },
      { name: 'requests.delete', category: 'requests', description: 'Delete requests' },
      { name: 'requests.assign', category: 'requests', description: 'Assign requests to users' },
      { name: 'users.read', category: 'users', description: 'View users' },
      { name: 'users.create', category: 'users', description: 'Create new users' },
      { name: 'users.update', category: 'users', description: 'Update users' },
      { name: 'users.delete', category: 'users', description: 'Delete users' },
      { name: 'admin.full', category: 'admin', description: 'Full administrative access' },
    ];

    const permissionIds: Record<string, number> = {};
    for (const perm of permissions) {
      const result = permissionStmt.run(perm.name, perm.category, perm.description);
      permissionIds[perm.name] = Number(result.lastInsertRowid);
    }
    console.log(`✅ Created ${permissions.length} permissions`);

    // Create roles
    const roleStmt = db.prepare(`
      INSERT INTO roles (company_id, name, description, is_system)
      VALUES (?, ?, ?, ?)
    `);

    const adminRoleResult = roleStmt.run(companyId, 'Admin', 'System Administrator', 1);
    const adminRoleId = adminRoleResult.lastInsertRowid;
    console.log(`✅ Created Admin role with ID: ${adminRoleId}`);

    const managerRoleResult = roleStmt.run(companyId, 'Manager', 'Department Manager', 0);
    const managerRoleId = managerRoleResult.lastInsertRowid;
    console.log(`✅ Created Manager role with ID: ${managerRoleId}`);

    const employeeRoleResult = roleStmt.run(companyId, 'Employee', 'Regular Employee', 0);
    const employeeRoleId = employeeRoleResult.lastInsertRowid;
    console.log(`✅ Created Employee role with ID: ${employeeRoleId}`);

    // Assign permissions to roles
    const rolePermStmt = db.prepare(`
      INSERT INTO role_permissions (role_id, permission_id)
      VALUES (?, ?)
    `);

    // Admin gets all permissions
    for (const permId of Object.values(permissionIds)) {
      rolePermStmt.run(adminRoleId, permId);
    }
    console.log(`✅ Assigned all permissions to Admin role`);

    // Manager gets most permissions except user management
    const managerPerms = ['requests.create', 'requests.read', 'requests.update', 'requests.assign', 'users.read'];
    for (const permName of managerPerms) {
      rolePermStmt.run(managerRoleId, permissionIds[permName]);
    }
    console.log(`✅ Assigned permissions to Manager role`);

    // Employee gets basic permissions
    const employeePerms = ['requests.create', 'requests.read'];
    for (const permName of employeePerms) {
      rolePermStmt.run(employeeRoleId, permissionIds[permName]);
    }
    console.log(`✅ Assigned permissions to Employee role`);

    // Assign roles to users
    const userRoleStmt = db.prepare(`
      INSERT INTO user_roles (user_id, role_id, scope, assigned_by)
      VALUES (?, ?, ?, ?)
    `);

    userRoleStmt.run(adminId, adminRoleId, 'company', null);
    console.log(`✅ Assigned Admin role to admin user`);

    userRoleStmt.run(user2Result.lastInsertRowid, employeeRoleId, 'company', adminId);
    console.log(`✅ Assigned Employee role to user 2`);

    userRoleStmt.run(user3Result.lastInsertRowid, employeeRoleId, 'company', adminId);
    console.log(`✅ Assigned Employee role to user 3`);

    userRoleStmt.run(user4Result.lastInsertRowid, managerRoleId, 'division', adminId);
    console.log(`✅ Assigned Manager role to user 4`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Demo Credentials:');
    console.log('   Email: admin@advanced-tech.com');
    console.log('   Password: password123');
    console.log('   Role: Admin (full access)');
    console.log('\n   Email: mohammed@advanced-tech.com');
    console.log('   Password: password123');
    console.log('   Role: Employee');
    console.log('\n   Email: sara@advanced-tech.com');
    console.log('   Password: password123');
    console.log('   Role: Employee');
    console.log('\n   Email: fatima@advanced-tech.com');
    console.log('   Password: password123');
    console.log('   Role: Manager');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    db.close();
    console.log('\n👋 Database connection closed');
  }
}

seed();
